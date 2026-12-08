#!/usr/bin/env python3
"""يولّد lib/pages/work/media.js من مجلدات public/assets/works/<slug>/ (ناتج optimize-works.py). شغّله بعد إضافة أي عمل."""
import glob, json, os, subprocess
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
W = os.path.join(R, 'public', 'assets', 'works')
def dims(p):
    w, h = subprocess.run(['identify', '-format', '%w %h', p], capture_output=True, text=True, check=True).stdout.split(); return int(w), int(h)
out = {}
for d in sorted(os.listdir(W)):
    p = os.path.join(W, d)
    if not os.path.isdir(p) or d.startswith('_'): continue
    e = {'dir': f'/assets/works/{d}'}
    if os.path.exists(os.path.join(p, 'cover.webp')): e['cover'] = 'cover.webp'; e['cw'], e['ch'] = dims(os.path.join(p, 'cover.webp'))
    if 'cover' in e:
        e['tone'] = subprocess.run(['convert', os.path.join(p, 'cover.webp'), '-format', '#%[hex:p{3,3}]', 'info:'], capture_output=True, text=True).stdout.strip()[:7].lower()
    pages = sorted(glob.glob(os.path.join(p, 'p[0-9][0-9].webp')))
    if pages:
        e['pages'] = []
        for f in pages:
            w, h = dims(f); e['pages'].append({'src': os.path.basename(f), 'w': w, 'h': h})
    if os.path.exists(os.path.join(p, 'video.mp4')):
        pr = subprocess.run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height:format=duration', '-of', 'json', os.path.join(p, 'video.mp4')], capture_output=True, text=True, check=True).stdout
        j = json.loads(pr); e['video'] = {'src': 'video.mp4', 'preview': 'preview.mp4', 'poster': 'poster.webp', 'w': j['streams'][0]['width'], 'h': j['streams'][0]['height'], 'duration': round(float(j['format']['duration'])), 'bytes': os.path.getsize(os.path.join(p, 'video.mp4'))}
    if os.path.exists(os.path.join(p, 'image.webp')): e['image'] = 'image.webp'
    out[d] = e
with open(os.path.join(R, 'lib', 'pages', 'work', 'media.js'), 'w', encoding='utf-8') as f:
    f.write('// مولَّد تلقائيا بواسطة scripts/build-manifest.py — لا تعدله يدويا.\nexport const media = ' + json.dumps(out, ensure_ascii=False, indent=1) + ';\n')
print(len(out), 'works')
