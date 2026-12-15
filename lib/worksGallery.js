/**
 * أعمال الرئيسية: ثلاثة فيديوهات بتكوين سينمائي. الفيديو يعمل وهو ظاهر فقط، والمشاهد تتحرك بسرعات مختلفة مع السكرول،
 * والضغط على أي عمل يفتحه في العارض الموحد (تفاصيل + بقية الأعمال).
 */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { works } from './pages/work/data.js';
import { createViewer } from './workViewer.js';

export function initWorksGallery(root, { reduced, cleanups }) {
  if (!root) return;
  const figs = [...root.querySelectorAll('.wg__f')];
  const vids = [...root.querySelectorAll('.wg__v')];
  let io = null;
  if (!reduced) {
    io = new IntersectionObserver((es) => es.forEach((e) => {
      const v = e.target;
      if (e.isIntersecting) { v.preload = 'auto'; v.play?.().catch?.(() => {}); } else v.pause?.();
    }), { threshold: 0.25, rootMargin: '80px 0px' });
    vids.forEach((v) => io.observe(v));
  }

  /* ظهور: القناع يفتح من الأسفل بالتتابع + حركة مختلفة السرعة لكل مشهد مع السكرول (للشاشات الكبيرة) */
  const rev = new IntersectionObserver((es) => es.filter((e) => e.isIntersecting).forEach((e) => { e.target.classList.add('is-in'); rev.unobserve(e.target); }), { threshold: 0.15 });
  figs.forEach((f, i) => { f.style.setProperty('--d', `${i * 0.14}s`); if (reduced) f.classList.add('is-in'); else rev.observe(f); });
  const mm = gsap.matchMedia();
  if (!reduced) {
    mm.add('(min-width: 1181px)', () => {
      const speeds = [-50, 70, -50]; /* الجانبان بنفس الحركة فيبقيان متقابلين دائما، والأوسط عكسهما */
      figs.forEach((f, i) => gsap.fromTo(f, { y: -speeds[i] * 0.6 }, { y: speeds[i] * 0.6, ease: 'none', scrollTrigger: { trigger: root, start: 'top bottom', end: 'bottom top', scrub: 0.6 } }));
    });
  }

  const viewer = createViewer(root, works, { reduced, cleanups });
  root.addEventListener('click', (e) => { const b = e.target.closest('[data-wg-open]'); if (b) viewer.open(+b.dataset.wi, b); });
  cleanups.push(() => { io?.disconnect(); rev.disconnect(); mm.revert(); ScrollTrigger.refresh(); });
}
