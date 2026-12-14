/**
 * صفحة أعمالنا: عمودان بإزاحة متدرجة (عمود واحد على الموبايل)، بطاقات بخلفية من ألوان العمل،
 * فيديو يعمل وهو ظاهر فقط، وعارض موحد بتفاصيل كل عمل (workViewer.js).
 * الصفحة تتحمل أي عدد من الأعمال.
 */
import { works } from './pages/work/data.js';
import { createViewer } from './workViewer.js';

export function initWorkPage(root, { gsap, ScrollTrigger, reduced, isTouch, cleanups, header }) {
  if (!root) return;
  const $ = (s, r = root) => r.querySelector(s);
  const $$ = (s, r = root) => [...r.querySelectorAll(s)];
  const grid = $('[data-wp-grid]');
  const cards = $$('[data-wp-item]', grid).sort((a, b) => +$('[data-wp-open]', a).dataset.i - +$('[data-wp-open]', b).dataset.i);

  /* ---------- أرقام الهيرو ---------- */
  $$('[data-count]').forEach((el) => {
    const to = +el.dataset.count;
    if (reduced) { el.textContent = to; return; }
    const o = { v: 0 };
    gsap.to(o, { v: to, duration: 1.4, delay: 0.7, ease: 'power2.out', onUpdate: () => (el.textContent = Math.round(o.v)) });
  });

  /* ---------- كل براند في صف واحد (يتحرك أفقيا بالسحب أو اللمس) + الفلترة ---------- */
  let key = 'all';
  const shown = () => cards.filter((c) => key === 'all' || c.dataset.cat === key);
  const brandOf = (c) => c.dataset.client || 'أعمال أخرى';
  const build = () => {
    grid.textContent = '';
    const groups = new Map();
    shown().forEach((c) => { const k = brandOf(c); if (!groups.has(k)) groups.set(k, []); groups.get(k).push(c); });
    let bi = 0;
    const total = groups.size;
    groups.forEach((list, name) => {
      bi += 1;
      const cats = [...new Set(list.map((c) => c.dataset.cat))];
      const sec = document.createElement('section');
      sec.className = 'wk-brand';
      sec.setAttribute('aria-label', name);
      sec.innerHTML = `<header class="wk-brand__h"><span class="wk-brand__n">${String(bi).padStart(2, '0')}</span><h2>${name}</h2><ul class="wk-brand__cats">${cats.map((t) => `<li>${t}</li>`).join('')}</ul><span class="wk-brand__c"><b>${list.length}</b> ${list.length === 1 ? 'عمل' : 'أعمال'}</span></header>`;
      const row = document.createElement('div');
      row.className = 'wk-row';
      list.forEach((card) => { const sm = card.querySelector('.wk-c__cap small'); if (sm) sm.textContent = card.dataset.cat; row.appendChild(card); });
      sec.appendChild(row);
      grid.appendChild(sec);
    });
  };
  build();

  /* ---------- شريط الأنواع: مؤشر متحرك + يبقى ظاهرا تحت الهيدر ---------- */
  const bar = $('[data-wk-bar]'), tabs = $('[data-wk-tabs]'), ind = $('[data-wk-ind]');
  const viewerRef = { v: null };
  const moveInd = (btn, instant) => {
    const set = { x: btn.offsetLeft, width: btn.offsetWidth };
    if (instant || reduced) gsap.set(ind, set); else gsap.to(ind, { ...set, duration: 0.55, ease: 'power3.out' });
    btn.scrollIntoView?.({ inline: 'center', block: 'nearest', behavior: instant || reduced ? 'auto' : 'smooth' });
  };
  requestAnimationFrame(() => moveInd($('.wk-t.is-on', tabs), true));
  const onResize = () => moveInd($('.wk-t.is-on', tabs), true);
  window.addEventListener('resize', onResize);

  let busy = false;
  const apply = (k) => {
    if (busy || k === key) return;
    busy = true;
    $$('.wk-t', tabs).forEach((b) => { const on = b.dataset.f === k; b.classList.toggle('is-on', on); b.setAttribute('aria-selected', on); if (on) moveInd(b); });
    const old = shown().filter((c) => c.isConnected);
    const swap = () => {
      key = k; build();
      viewerRef.v?.setOrder(shown().map((c) => +$('[data-wp-open]', c).dataset.i));
      const top = $('.wk-bar').getBoundingClientRect().top + scrollY - 100;
      if (scrollY > top + 200) scrollTo({ top, behavior: reduced ? 'auto' : 'smooth' });
      const now = shown();
      now.forEach((c) => { c.classList.remove('is-in'); c.style.opacity = ''; c.style.transform = ''; });
      void grid.offsetWidth;
      now.forEach((c, i) => setTimeout(() => c.classList.add('is-in'), reduced ? 0 : 120 + i * 110));
      busy = false;
    };
    if (reduced || !old.length) { swap(); return; }
    gsap.to(old, { opacity: 0, y: 24, duration: 0.3, stagger: 0.03, ease: 'power2.in', onComplete: swap });
  };
  tabs.addEventListener('click', (e) => { const b = e.target.closest('.wk-t'); if (b) apply(b.dataset.f); });

  /* ---------- الفيديو يعمل وهو ظاهر فقط ---------- */
  const vids = $$('video', root).filter((v) => !v.closest('.wv'));
  let io = null;
  if (!reduced) {
    io = new IntersectionObserver((es) => es.forEach((e) => {
      const v = e.target;
      if (e.isIntersecting) { v.preload = 'auto'; v.play?.().catch?.(() => {}); } else v.pause?.();
    }), { threshold: 0.3, rootMargin: '120px 0px' });
    vids.forEach((v) => io.observe(v));
  }

  /* ---------- ظهور البطاقات: القناع يفتح والصورة تستقر ---------- */
  const rev = new IntersectionObserver((es) => {
    es.filter((e) => e.isIntersecting).forEach((e) => { e.target.classList.add('is-in'); rev.unobserve(e.target); });
  }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
  cards.forEach((c) => (reduced ? c.classList.add('is-in') : rev.observe(c)));

  /* ---------- زر «عرض العمل» يتبع المؤشر (للماوس فقط) ---------- */
  if (!isTouch && !reduced) {
    const mv = (e) => {
      const m = e.target.closest('.wk-c__m'); if (!m) return;
      const r = m.getBoundingClientRect();
      m.style.setProperty('--mx', `${e.clientX - r.left}px`); m.style.setProperty('--my', `${e.clientY - r.top}px`);
    };
    grid.addEventListener('pointermove', mv);
    cleanups.push(() => grid.removeEventListener('pointermove', mv));
  }

  /* ---------- العارض الموحد ---------- */
  const viewer = createViewer(root, works, { reduced, cleanups });
  viewerRef.v = viewer;
  grid.addEventListener('click', (e) => { const b = e.target.closest('[data-wp-open]'); if (b) viewer.open(+b.dataset.i, b); });

  cleanups.push(() => {
    io?.disconnect(); rev.disconnect();
    window.removeEventListener('resize', onResize);
  });
}
