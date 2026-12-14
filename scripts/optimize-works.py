#!/usr/bin/env python3
"""
تجهيز الأعمال للويب بدون فقد ملحوظ في الجودة.
الاستخدام:  python3 scripts/optimize-works.py <ملف-مصدر> <slug>
  - PDF  : كل صفحة تتحول إلى WebP (أطول ضلع ≤ 1800px) + غلاف صغير cover.webp. يطبع JSON بالصفحات.
  - فيديو: نسخة كاملة H.264 (CRF 28 بسقف bitrate، faststart) + معاينة قصيرة صامتة للكروت + poster.webp.
  - صورة : نسخة WebP (≤ 2000px) + غلاف.
  - PPTX : يتحول إلى PDF أولا (LibreOffice) ثم يعامل كـ PDF.
المخرجات في public/assets/works/<slug>/ . يتطلب: ffmpeg, pdftoppm, ImageMagick (convert).
"""
import json, os, subprocess, sys, shutil, tempfile, glob

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'public', 'assets', 'works')
MAXSIDE = 1800
def run(*a): subprocess.run(a, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
def out(*a): return subprocess.run(a, check=True, capture_output=True, text=True).stdout
def webp(src, dst, side, q=84):
    run('convert', src, '-resize', f'{side}x{side}>', '-colorspace', 'sRGB', '-strip', '-define', 'webp:method=6', '-define', 'webp:sharp-yuv=true', '-quality', str(q), dst)
def dims(p):
    w, h = out('identify', '-format', '%w %h', p).split(); return int(w), int(h)

def do_pdf(src, dst):
    import re
    info = out('pdfinfo', '-f', '1', '-l', '9999', src)
    sizes = [(float(m.group(1)), float(m.group(2))) for m in re.finditer(r'Page\s+\d+ size:\s+([\d.]+) x ([\d.]+)', info)]
    if not sizes:
        m = re.search(r'Page size:\s+([\d.]+) x ([\d.]+)', info); sizes = [(float(m.group(1)), float(m.group(2)))]
    tmp = tempfile.mkdtemp(); pages = []
    for i, (pw, ph) in enumerate(sizes, 1):
        dpi = max(72, min(600, int(MAXSIDE / max(pw, ph) * 72)))
        base = os.path.join(tmp, f'p{i}')
        run('pdftoppm', '-r', str(dpi), '-f', str(i), '-l', str(i), '-png', '-singlefile', src, base)
        name = f'p{i:02d}.webp'; webp(base + '.png', os.path.join(dst, name), MAXSIDE)
        w, h = dims(os.path.join(dst, name)); pages.append({'src': name, 'w': w, 'h': h})
    webp(os.path.join(dst, pages[0]['src']), os.path.join(dst, 'cover.webp'), 720, 80)
    shutil.rmtree(tmp)
    return {'kind': 'pages', 'pages': pages}

def do_video(src, dst):
    probe = out('ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height:format=duration', '-of', 'csv=p=0:s=x', src).split()
    w, h = [int(x) for x in probe[0].split('x')[:2]]; dur = float(probe[-1].split('x')[-1]) if 'x' in probe[-1] else float(probe[-1])
    land = w > h   # الأفقي أخف: عرض 960 وسقف 800k (فيديو طويل بحجم خفيف)
    run('ffmpeg', '-y', '-i', src, '-vf', f"scale='min({960 if land else 1080},iw)':-2,fps=30", '-c:v', 'libx264', '-crf', '27', '-maxrate', '800k' if land else '1100k', '-bufsize', '1600k' if land else '2200k', '-preset', 'slow', '-pix_fmt', 'yuv420p', '-profile:v', 'high', '-c:a', 'aac', '-b:a', '48k', '-ac', '2', '-movflags', '+faststart', os.path.join(dst, 'video.mp4'))
    pw = 480 if h >= w else 640
    run('ffmpeg', '-y', '-ss', '1', '-t', '9', '-i', src, '-an', '-vf', f'scale={pw}:-2,fps=24', '-c:v', 'libx264', '-crf', '30', '-preset', 'slow', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', os.path.join(dst, 'preview.mp4'))
    tmp = os.path.join(tempfile.mkdtemp(), 'p.png'); run('ffmpeg', '-y', '-ss', '2', '-i', src, '-frames:v', '1', tmp)
    webp(tmp, os.path.join(dst, 'poster.webp'), 1000, 82); webp(tmp, os.path.join(dst, 'cover.webp'), 720, 80)
    return {'kind': 'video', 'w': w, 'h': h, 'duration': round(dur), 'bytes': os.path.getsize(os.path.join(dst, 'video.mp4'))}

def do_image(src, dst):
    webp(src, os.path.join(dst, 'image.webp'), 2000, 85); webp(src, os.path.join(dst, 'cover.webp'), 720, 80)
    w, h = dims(os.path.join(dst, 'image.webp')); return {'kind': 'image', 'w': w, 'h': h}

if __name__ == '__main__':
    src, slug = sys.argv[1], sys.argv[2]
    dst = os.path.join(ROOT, slug); os.makedirs(dst, exist_ok=True)
    ext = os.path.splitext(src)[1].lower()
    if ext in ('.pptx', '.ppt', '.key'):
        t = tempfile.mkdtemp(); run('soffice', '--headless', '--convert-to', 'pdf', '--outdir', t, src); src = glob.glob(os.path.join(t, '*.pdf'))[0]; ext = '.pdf'
    res = do_pdf(src, dst) if ext == '.pdf' else do_video(src, dst) if ext in ('.mp4', '.mov', '.m4v', '.webm') else do_image(src, dst)
    res['bytes_total'] = sum(os.path.getsize(os.path.join(dst, f)) for f in os.listdir(dst))
    print(json.dumps(res, ensure_ascii=False))
