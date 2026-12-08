/**
 * عارض الأعمال: يفتح أي عمل (فيديو أو صورة أو ملف متعدد الصفحات) مع تفاصيله.
 * ← → تنقل بين الصفحات ثم الأعمال، النقر على الصورة يكبّرها، السحب باللمس، Esc للإغلاق.
 */
export function createViewer(root, works, { reduced, cleanups }) {
  const lb = root && root.querySelector('[data-wv]');
  if (!lb) return { open() {}, setOrder() {} };
  const $ = (s) => lb.querySelector(s);
  const pad2 = (v) => String(v).padStart(2, '0');
  const media = $('[data-wv-media]');
  const stage = $('[data-wv-stage]');
  let wi = -1, pi = 0, opener = null;
  let order = works.map((_, i) => i);   // ترتيب التنقل (يتغير بحسب الفلتر الحالي)
  const setOrder = (arr) => { order = arr && arr.length ? arr : works.map((_, i) => i); };

  const cur = () => works[wi];
  const pagesOf = (w) => (w.kind === 'pages' ? w.pages : []);
  // أبعاد الوسائط الحالية (لتحديد نسبة الإطار)
  const dims = (w) => {
    const d = w.kind === 'video' ? w.video : w.kind === 'pages' ? w.pages[pi] : null;
    if (d && d.w && d.h) return [d.w, d.h];
    const [a, b] = String(w.ratio || '1/1').split('/').map(Number);
    return [a || 1, b || 1];
  };

  const mount = (animate = true) => {
    const w = cur();
    media.querySelector('video')?.pause();
    media.textContent = '';
    media.classList.remove('is-zoom');
    const [fw, fh] = dims(w);
    const fig = document.createElement('div'); fig.className = 'wv__fig'; fig.style.setProperty('--ar', (fw / fh).toFixed(4));
    media.appendChild(fig);
    stage.style.setProperty('--amb', `url("${w.cover}")`);
    if (w.kind === 'video') {
      const v = document.createElement('video');
      v.src = w.video.src; v.poster = w.video.poster; v.controls = true; v.autoplay = true; v.loop = true; v.playsInline = true;
      fig.appendChild(v); v.play().catch(() => {});
    } else {
      const src = w.kind === 'pages' ? w.pages[pi].src : w.image || w.cover;
      const im = document.createElement('img');
      im.src = src; im.alt = `${w.title}${w.kind === 'pages' && w.pages.length > 1 ? ` — صفحة ${pi + 1}` : ''}`; im.draggable = false; im.decoding = 'async';
      fig.appendChild(im);
      const nx = pagesOf(w)[pi + 1]; if (nx) { const pre = new Image(); pre.src = nx.src; }
    }
    if (animate && media.animate && !reduced) media.animate([{ opacity: 0, transform: 'scale(.985)' }, { opacity: 1, transform: 'none' }], { duration: 380, easing: 'cubic-bezier(.22,1,.36,1)' });
    const n = pagesOf(w).length;
    stage.classList.toggle('has-pages', n > 1);
    $('[data-wv-pc]').textContent = n > 1 ? `${pad2(pi + 1)} / ${pad2(n)}` : '';
    lb.querySelectorAll('[data-wv-thumbs] button').forEach((b, k) => b.classList.toggle('is-on', k === pi));
    lb.querySelector('[data-wv-thumbs] .is-on')?.scrollIntoView({ inline: 'center', block: 'nearest', behavior: reduced ? 'auto' : 'smooth' });
  };

  const fill = () => {
    const w = cur();
    $('[data-wv-cat]').textContent = w.cat;
    $('[data-wv-title]').textContent = w.title;
    $('[data-wv-desc]').textContent = w.desc || '';
    const dl = $('[data-wv-dl]'); dl.textContent = '';
    (w.details || []).forEach(([k, v]) => { const r = document.createElement('div'); const a = document.createElement('dt'); a.textContent = k; const b = document.createElement('dd'); b.textContent = v; r.append(a, b); dl.appendChild(r); });
    const sv = $('[data-wv-sv]'); sv.textContent = '';
    (w.services || []).forEach((s) => { const c = document.createElement('span'); c.textContent = s; sv.appendChild(c); });
    sv.hidden = !(w.services || []).length;
    const vis = $('[data-wv-visit]'); vis.hidden = !w.href; if (w.href) vis.href = w.href;
    const th = $('[data-wv-thumbs]'); th.textContent = '';
    pagesOf(w).forEach((p, k) => {
      if (pagesOf(w).length < 2) return;
      const b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', `صفحة ${k + 1}`);
      const im = document.createElement('img'); im.src = p.src; im.alt = ''; im.loading = 'lazy'; im.draggable = false;
      b.appendChild(im); b.addEventListener('click', () => { pi = k; mount(); }); th.appendChild(b);
    });
    const k = Math.max(0, order.indexOf(wi)), n = order.length;
    $('[data-wv-count]').textContent = `${pad2(k + 1)} / ${pad2(n)}`;
    $('[data-wv-prog]').style.setProperty('--p', `${((k + 1) / n) * 100}%`);
    const pw = works[order[(k - 1 + n) % n]], nw = works[order[(k + 1) % n]];
    $('[data-wv-pt]').textContent = pw.title; $('[data-wv-pimg]').src = pw.cover;
    $('[data-wv-nt]').textContent = nw.title; $('[data-wv-nimg]').src = nw.cover;
    $('[data-wv-prev]').hidden = $('[data-wv-next]').hidden = n < 2;
  };

  const goWork = (d, last = false) => {
    const k = Math.max(0, order.indexOf(wi));
    wi = order[(k + d + order.length) % order.length];
    pi = last ? Math.max(0, pagesOf(cur()).length - 1) : 0;
    fill(); mount();
  };
  const goPage = (d) => {
    const n = pagesOf(cur()).length;
    if (n > 1 && pi + d >= 0 && pi + d < n) { pi += d; mount(); return; }
    goWork(d, d < 0);
  };

  const close = () => {
    if (lb.hidden) return;
    lb.classList.remove('is-open'); media.querySelector('video')?.pause();
    document.documentElement.classList.remove('wlb-lock');
    setTimeout(() => { lb.hidden = true; media.textContent = ''; }, reduced ? 0 : 300);
    opener?.focus?.({ preventScroll: true });
  };
  const open = (i, from, page = 0) => {
    if (!works[i]) return;
    wi = i; pi = page; opener = from || null;
    fill();
    lb.hidden = false; mount(false); void lb.offsetWidth; lb.classList.add('is-open');
    document.documentElement.classList.add('wlb-lock');
    $('.wv__x').focus({ preventScroll: true });
  };

  lb.querySelectorAll('[data-wv-close]').forEach((x) => x.addEventListener('click', close));
  $('[data-wv-prev]').addEventListener('click', () => goWork(-1));
  $('[data-wv-next]').addEventListener('click', () => goWork(1));
  $('[data-wv-pprev]').addEventListener('click', () => goPage(-1));
  $('[data-wv-pnext]').addEventListener('click', () => goPage(1));
  lb.addEventListener('wheel', (e) => { if (!e.target.closest('.wv__side, .wv__thumbs')) e.preventDefault(); }, { passive: false });

  // تكبير الصور بالنقر مع تتبع المؤشر
  media.addEventListener('click', (e) => {
    const im = e.target.closest('img'); if (!im) return;
    const r = im.getBoundingClientRect();
    im.style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`;
    media.classList.toggle('is-zoom');
  });
  media.addEventListener('pointermove', (e) => {
    if (!media.classList.contains('is-zoom')) return;
    const im = media.querySelector('img'); if (!im) return;
    const r = media.getBoundingClientRect();
    im.style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`;
  });

  // سحب باللمس
  let sx = 0, sy = 0;
  stage.addEventListener('pointerdown', (e) => { sx = e.clientX; sy = e.clientY; });
  stage.addEventListener('pointerup', (e) => {
    if (media.classList.contains('is-zoom') || e.target.closest('video, button')) return;
    const dx = e.clientX - sx, dy = e.clientY - sy;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) goPage(dx < 0 ? 1 : -1);
  });

  const onKey = (e) => {
    if (lb.hidden) return;
    if (e.key === 'Escape') { if (media.classList.contains('is-zoom')) media.classList.remove('is-zoom'); else close(); }
    else if (e.key === 'ArrowLeft') goPage(1);
    else if (e.key === 'ArrowRight') goPage(-1);
  };
  document.addEventListener('keydown', onKey);
  cleanups.push(() => { document.removeEventListener('keydown', onKey); document.documentElement.classList.remove('wlb-lock'); });
  return { open, close, setOrder };
}
