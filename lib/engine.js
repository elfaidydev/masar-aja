import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { routes } from './pages/index.js';
import { initFloatSection } from './floatSection.js';
import { initImpactVideo } from './impactVideo.js';
import { initWorksGallery } from './worksGallery.js';
import { initPlans } from './plansSection.js';
import { initWorkPage } from './workPage.js';
import { initHailMap } from './hailMap.js';

gsap.registerPlugin(ScrollTrigger);
export function startEngine(router) {
const SHOW_TRAIL = false;

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const isTouch = matchMedia('(hover: none), (pointer: coarse)').matches;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
/* على اللمس السكرول الأصلي سلس أصلا، فنربط الحركة به مباشرة بدل scrub متأخر */
const S = (v) => (isTouch ? true : v);
ScrollTrigger.config({ ignoreMobileResize: true });

const app = $('#app');
const body = document.body;
const header = $('.header');

/* ------------------------------------------------------------------ */
/* Smooth scroll (Lenis) wired to GSAP                                 */
/* ------------------------------------------------------------------ */
const lenis = new Lenis({
  duration: 1.25,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: !reduced,
  wheelMultiplier: 0.95,
  touchMultiplier: 1.4,
});
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((t) => lenis.raf(t * 1000));
gsap.ticker.lagSmoothing(0);
lenis.stop();

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */
let introDelay = 0; // extra delay for animations that fire during page entry

/** Split an element's text into words, keeping nested tags and <br>. */
function splitWords(el, mask = true) {
  const out = [];
  const build = (src, dst) => {
    src.childNodes.forEach((n) => {
      if (n.nodeType === 3) {
        n.textContent.split(/(\s+)/).forEach((tok) => {
          if (!tok) return;
          if (/^\s+$/.test(tok)) return dst.appendChild(document.createTextNode(' '));
          const inner = document.createElement('span');
          inner.className = 'wi';
          inner.textContent = tok;
          out.push(inner);
          if (mask) {
            const outer = document.createElement('span');
            outer.className = 'w';
            outer.appendChild(inner);
            dst.appendChild(outer);
          } else dst.appendChild(inner);
        });
      } else if (n.nodeName === 'BR') dst.appendChild(n.cloneNode());
      else if (n.nodeType === 1) {
        const c = n.cloneNode(false);
        build(n, c);
        dst.appendChild(c);
      }
    });
  };
  const frag = document.createDocumentFragment();
  build(el, frag);
  el.replaceChildren(frag);
  el.setAttribute('aria-label', el.textContent);
  return out;
}

/* ------------------------------------------------------------------ */
/* Cursor                                                              */
/* ------------------------------------------------------------------ */
function initCursor() {
  if (isTouch) return;
  const cursor = $('.cursor');
  const dot = $('.cursor__dot');
  const ring = $('.cursor__ring');
  const label = $('.cursor__label');
  cursor.classList.add('is-hidden');

  const dx = gsap.quickTo(dot, 'x', { duration: 0.08, ease: 'power3' });
  const dy = gsap.quickTo(dot, 'y', { duration: 0.08, ease: 'power3' });
  const rx = gsap.quickTo(ring, 'x', { duration: 0.32, ease: 'power3' });
  const ry = gsap.quickTo(ring, 'y', { duration: 0.32, ease: 'power3' });

  window.addEventListener('mousemove', (e) => {
    cursor.classList.remove('is-hidden');
    dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY);
  });
  document.addEventListener('mouseleave', () => cursor.classList.add('is-hidden'));
  document.addEventListener('mousedown', () => gsap.to(ring, { scale: 0.82, duration: 0.25, ease: 'power3.out' }));
  document.addEventListener('mouseup', () => gsap.to(ring, { scale: 1, duration: 0.5, ease: 'elastic.out(1,.5)' }));

  const FILL = '.pill-btn, .round-btn, .fcta__btn, .nav__cta';
  document.addEventListener('mouseover', (e) => {
    const t = e.target.closest?.('[data-cursor]');
    cursor.classList.remove('is-hover', 'is-view', 'is-btn');
    if (e.target.closest?.(FILL)) cursor.classList.add('is-btn');
    else if (t) {
      if (t.dataset.cursor === 'view') {
        label.textContent = t.dataset.cursorLabel || 'View';
        cursor.classList.add('is-view');
      } else cursor.classList.add('is-hover');
    }
  });

  /* تعبئة الأزرار من نقطة دخول/خروج الماوس (Cuberto) */
  const setFill = (b, e) => {
    const r = b.getBoundingClientRect();
    const x = e.clientX - r.left, y = e.clientY - r.top;
    b.style.setProperty('--fx', `${x}px`);
    b.style.setProperty('--fy', `${y}px`);
    b.style.setProperty('--fd', `${2 * Math.hypot(Math.max(x, r.width - x), Math.max(y, r.height - y))}px`);
  };
  document.addEventListener('mouseover', (e) => {
    const b = e.target.closest?.(FILL);
    if (!b || b.contains(e.relatedTarget)) return;
    setFill(b, e); b.classList.add('is-fill');
  });
  document.addEventListener('mouseout', (e) => {
    const b = e.target.closest?.(FILL);
    if (!b || b.contains(e.relatedTarget)) return;
    setFill(b, e); b.classList.remove('is-fill');
  });
}

/* ------------------------------------------------------------------ */
/* Header + menu                                                       */
/* ------------------------------------------------------------------ */
let menuOpen = false;
const menu = $('.menu');
const burger = $('.burger');

function openMenu() {
  if (menuOpen) return;
  menuOpen = true;
  body.classList.add('menu-open');
  burger.classList.add('is-open');
  header.classList.remove('is-hidden');
  lenis.stop();
  gsap.set(menu, { visibility: 'visible' });
  gsap.set('.menu__list a', { yPercent: 110 });
  gsap.set('.menu__logo', { opacity: 0, y: 14 });
  gsap.timeline()
    .fromTo('.menu__bg', { clipPath: 'circle(0% at 52px 44px)' }, { clipPath: 'circle(150% at 52px 44px)', duration: 1.1, ease: 'power3.inOut' })
    .to('.menu__list a', { yPercent: 0, duration: 1, stagger: 0.07, ease: 'power4.out' }, 0.35)
    .to('.menu__logo', { opacity: 1, y: 0, duration: 0.65, ease: 'power3.out' }, 0.42)
    .to('.menu__foot', { opacity: 1, duration: 0.6 }, 0.8);
}
function closeMenu(instant = false) {
  if (!menuOpen) return;
  menuOpen = false;
  body.classList.remove('menu-open');
  burger.classList.remove('is-open');
  const done = () => { gsap.set(menu, { visibility: 'hidden' }); lenis.start(); };
  if (instant) { gsap.set('.menu__foot', { opacity: 0 }); gsap.set('.menu__logo', { opacity: 0 }); return done(); }
  gsap.timeline({ onComplete: done })
    .to('.menu__logo', { opacity: 0, duration: 0.2 }, 0)
    .to('.menu__foot', { opacity: 0, duration: 0.25 })
    .to('.menu__list a', { yPercent: -110, duration: 0.5, stagger: 0.03, ease: 'power3.in' }, 0)
    .to('.menu__bg', { clipPath: 'circle(0% at 52px 44px)', duration: 0.8, ease: 'power3.inOut' }, 0.15);
}
burger.addEventListener('click', () => (menuOpen ? closeMenu() : openMenu()));
window.addEventListener('keydown', (e) => e.key === 'Escape' && closeMenu());

/* آخر لحظة حدث فيها تمرير: لتجاهل «لمسة إيقاف التمرير» التي قد تقع على رابط الهيدر فتنقل الصفحة للبداية */
let lastScrollAt = 0;
window.addEventListener('scroll', () => { lastScrollAt = performance.now(); }, { passive: true });
let headerLock = 0;
lenis.on('scroll', ({ scroll, direction }) => {
  if (menuOpen) return;
  header.classList.toggle('is-solid', scroll > 60);
  const hide = direction === 1 && scroll > 300;
  if (!hide && header.classList.contains('is-hidden')) {
    /* عند ظهور الهيدر أثناء التمرير لأعلى لا يستقبل لمسا لنصف ثانية: الإصبع الذي يوقف التمرير لا يضغط روابطه */
    header.style.pointerEvents = 'none';
    clearTimeout(headerLock);
    headerLock = setTimeout(() => { header.style.pointerEvents = ''; }, 550);
  }
  header.classList.toggle('is-hidden', hide);
});

function setActiveNav(path) {
  $$('.nav__link').forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === path));
}


/* ------------------------------------------------------------------ */
/* Winding trail: a thick ribbon that loops and grows with scroll      */
/* ------------------------------------------------------------------ */
function initTrail(trail, cleanups) {
  const svg = $('.trail__svg', trail);
  const line = $('.trail__line', trail);
  const glow = $('.trail__glow', trail);
  const head = $('.trail__head', trail);
  const state = { p: 0 };
  let len = 1;

  const draw = () => {
    const off = len * (1 - state.p);
    line.style.strokeDashoffset = off;
    glow.style.strokeDashoffset = off;
    const pt = line.getPointAtLength(Math.max(0.01, len * state.p));
    head.setAttribute('cx', pt.x);
    head.setAttribute('cy', pt.y);
    head.style.opacity = state.p > 0.004 && state.p < 0.998 ? 1 : 0;
  };

  const build = () => {
    const W = trail.offsetWidth, H = trail.offsetHeight;
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
        const gr = $('#rt3g', svg); if (gr) { gr.setAttribute('y2', H); }
    const L = gsap.utils.clamp(100, 210, W * 0.1 + 60);       // loop radius
    const k = (0.206 * H) / L;                                 // number of coils
    const N = 700;
    let d = '';
    for (let i = 0; i <= N; i++) {
      const t = i / N;
      const th = Math.PI * 2 * k * t + 0.8 * Math.sin(Math.PI * 2 * 1.7 * t + 1) + 0.5 * Math.sin(Math.PI * 2 * 3.1 * t);
      const x = W * (0.5 + 0.4 * Math.sin(th + 0.6 * Math.sin(Math.PI * 2 * 0.9 * t)));
      const y = H * 0.02 + t * H * 0.94 + L * Math.cos(th);
      d += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1);
    }
    line.setAttribute('d', d);
    glow.setAttribute('d', d);
    len = line.getTotalLength();
    [line, glow].forEach((el) => { el.style.strokeDasharray = len; });
    draw();
  };

  build();
  gsap.to(state, {
    p: 1, ease: 'none', onUpdate: draw,
    scrollTrigger: { trigger: trail, start: 'top 65%', end: 'bottom 75%', scrub: S(1.4) },
  });
  gsap.fromTo(svg, { rotate: -2.5 }, { rotate: 2.5, ease: 'none', transformOrigin: '50% 50%', scrollTrigger: { trigger: trail, start: 'top bottom', end: 'bottom top', scrub: S(1.2) } });

  const onRefresh = () => build();
  ScrollTrigger.addEventListener('refresh', onRefresh);
  cleanups.push(() => ScrollTrigger.removeEventListener('refresh', onRefresh));
}

/* ------------------------------------------------------------------ */
/* Page setup                                                          */
/* ------------------------------------------------------------------ */
let ctx = null;
let cleanups = [];

/* صفحة /qr: ظهور العناصر من الأعلى للأسفل بتتابع واحد (حتى لو كانت كلها داخل الشاشة)، مع اهتزاز خفيف عند اللمس */
function initQrPage(page) {
  const items = $$('[data-rv]', page);
  if (!items.length) return;
  const show = (el, i) => { el.style.setProperty('--rd', `${i * 85}ms`); el.classList.add('is-in'); };
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-in'));
    return;
  }
  let first = true;
  const io = new IntersectionObserver((entries) => {
    const hit = entries.filter((en) => en.isIntersecting).map((en) => en.target)
      .sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top || (a.compareDocumentPosition(b) & 4 ? -1 : 1));
    hit.forEach((el, i) => { io.unobserve(el); show(el, i + (first ? 9 : 0)); });
    if (hit.length) first = false;
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  items.forEach((el) => io.observe(el));
  const buzz = (ev) => { if (ev.target.closest?.('a')) navigator.vibrate?.(8); };
  page.addEventListener('pointerdown', buzz, { passive: true });
  cleanups.push(() => { io.disconnect(); page.removeEventListener('pointerdown', buzz); });
}

function initPage() {
  ctx?.revert();
  cleanups.forEach((fn) => fn());
  cleanups = [];

  ctx = gsap.context(() => {
    const page = $('.page', app);
    if (page?.classList.contains('page--qr')) initQrPage(page);

    /* headline splits (masked word rise) */
    $$('[data-split]', page).forEach((el) => {
      const words = splitWords(el, true);
      gsap.set(words, { yPercent: 110 });
      ScrollTrigger.create({
        trigger: el, start: 'top 88%', once: true,
        onEnter: () => gsap.to(words, { yPercent: 0, duration: 1.2, ease: 'power4.out', stagger: 0.06, delay: introDelay }),
      });
    });

    /* paragraph scrub (words light up as you scroll) */
    $$('[data-split-lines]', page).forEach((el) => {
      const words = splitWords(el, false);
      gsap.set(words, { opacity: 0.16 });
      gsap.to(words, {
        opacity: 1, ease: 'none', stagger: 0.5,
        scrollTrigger: { trigger: el, start: 'top 82%', end: 'bottom 48%', scrub: S(0.6) },
      });
    });

    /* simple fades */
    $$('[data-fade]', page).forEach((el) => {
      ScrollTrigger.create({
        trigger: el, start: 'top 92%', once: true,
        onEnter: () => gsap.fromTo(el, { opacity: 0, y: 40 }, { opacity: el.classList.contains('eyebrow') ? 0.7 : 1, y: 0, duration: 1, ease: 'power3.out', delay: introDelay }),
      });
    });

    /* batched reveal for grids */
    gsap.set($$('[data-reveal]', page), { opacity: 0, y: 80 });
    ScrollTrigger.batch($$('[data-reveal]', page), {
      start: 'top 90%', once: true,
      onEnter: (b) => gsap.to(b, { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out', stagger: 0.12, delay: introDelay }),
    });

    /* services route: line draws with scroll, stations light up, art drifts */
    $$('[data-rt]', page).forEach((box) => {
      const svg = $('.rt3__svg', box), car = $('.rt3__car', box), fin = $('.rt3__fin', box), sts = $$('.rt__s', box);
      const road = $('.rt3__road', svg), paths = $$('path', svg), prog = $('.rt3__prog', svg);
      let L = 1, marks = [], cur = 0;
      const update = (p) => {
        cur = p;
        const l = p * L, q = road.getPointAtLength(l);
        prog.style.strokeDashoffset = String(1 - p);
        car.style.transform = `translate(${q.x}px,${q.y}px) translate(-50%,-50%)`;
        sts.forEach((s, i) => s.classList.toggle('is-on', l >= marks[i] - 10));
        fin.classList.toggle('is-on', p > 0.985);
      };
      const build = () => {
        const br = box.getBoundingClientRect(), W = box.offsetWidth, H = box.offsetHeight;
        svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
        const gr = $('#rt3g', svg); if (gr) { gr.setAttribute('y2', H); }
        const pts = sts.map((s) => { const r = $('.rt__node', s).getBoundingClientRect(); return { x: r.left + r.width / 2 - br.left, y: r.top + r.height / 2 - br.top }; });
        const first = pts[0], last = pts[pts.length - 1];
        const lastBox = sts[sts.length - 1].getBoundingClientRect();
        const endY = Math.max(last.y + 120, lastBox.bottom - br.top + 40);
        const wind = window.innerWidth <= 1180;
        const bot0 = lastBox.bottom - br.top + 4;
        const fx = wind ? W / 2 : last.x, fy = wind ? bot0 + 92 : endY;
        const all = [{ x: first.x, y: Math.max(0, first.y - 100) }, ...pts, { x: fx, y: fy }];
        let d = `M${all[0].x} ${all[0].y}`;
        for (let i = 1; i < all.length; i++) {
          const a = all[i - 1], b = all[i], m = (b.y - a.y) / 2;
          const st = sts[i - 2];
          if (wind && st && i < all.length - 1 && Math.abs(a.x - b.x) > 20) {
            /* phones: run straight down the gutter, swing to the other side in the gap between stations */
            const bot = st.getBoundingClientRect().bottom - br.top + 4, top2 = b.y - 30, m2 = (top2 - bot) / 2;
            d += ` L${a.x} ${bot} C${a.x} ${bot + m2} ${b.x} ${top2 - m2} ${b.x} ${top2} L${b.x} ${b.y}`;
          } else if (wind && i === all.length - 1) {
            /* phones: the road leaves the last station and curls into the page centre */
            const m3 = (b.y - bot0) / 2;
            d += ` L${a.x} ${bot0} C${a.x} ${bot0 + m3} ${b.x} ${b.y - m3} ${b.x} ${b.y}`;
          } else d += ` C${a.x} ${a.y + m} ${b.x} ${b.y - m} ${b.x} ${b.y}`;
        }
        paths.forEach((p) => p.setAttribute('d', d));
        L = road.getTotalLength();
        marks = pts.map((pt) => { let best = 0, bd = 1e12; for (let l = 0; l <= L; l += 5) { const q = road.getPointAtLength(l); const dd = (q.x - pt.x) ** 2 + (q.y - pt.y) ** 2; if (dd < bd) { bd = dd; best = l; } } return best; });
        const end = all[all.length - 1];
        fin.style.left = end.x + 'px'; fin.style.top = end.y + 'px';
        fin.classList.toggle('is-c', wind); fin.classList.toggle('is-l', !wind && end.x < W / 2);
        update(reduced ? 1 : cur);
      };
      build();
      const ro = new ResizeObserver(() => build());
      ro.observe(box);
      cleanups.push(() => ro.disconnect());
      if (!reduced) ScrollTrigger.create({ trigger: box, start: 'top 62%', end: 'bottom 85%', scrub: S(0.4), onUpdate: (self) => update(self.progress) });
      sts.forEach((st) => {
        const art = $('.rt__art', st);
        if (art && !reduced && window.innerWidth > 1180) gsap.fromTo(art, { y: 30 }, { y: -30, ease: 'none', scrollTrigger: { trigger: st, start: 'top bottom', end: 'bottom top', scrub: S(true) } });
      });
    });

    /* services explorer: rows <-> stage panels */
    $$('[data-spx]', page).forEach((box) => {
      const rows = $$('.spx__r', box), panels = $$('.spx__p', box);
      const open = (i, toggle) => {
        const same = rows[i].classList.contains('is-on');
        const mobile = window.matchMedia('(max-width: 1180px)').matches;
        rows.forEach((r, k) => { const on = k === i && !(toggle && mobile && same); r.classList.toggle('is-on', on); r.setAttribute('aria-expanded', on); });
        panels.forEach((p2, k) => p2.classList.toggle('is-on', k === i));
      };
      rows.forEach((r, i) => {
        r.addEventListener('click', () => open(i, true));
        r.addEventListener('focus', () => open(i));
        r.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(i, true); } });
        if (!isTouch) r.addEventListener('pointerenter', () => { if (window.innerWidth > 1180) open(i); });
      });
    });

    /* services: staggered reveal + cursor-follow glow on the hover fill */
    const svcGrid = $('[data-svc-grid]', page);
    if (svcGrid) {
      const cards = $$('li', svcGrid);
      if (!reduced) {
        gsap.set(cards, { opacity: 0, y: 22 });
        ScrollTrigger.create({
          trigger: svcGrid,
          start: 'top 86%',
          once: true,
          onEnter: () =>
            gsap.to(cards, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.05, delay: introDelay * 0.35, clearProps: 'opacity,transform' }),
        });
      }
    }

    /* contact: animated Hail map, live Hail time, mailto form */
    const hmap = $('[data-hmap]', page);
    if (hmap) initHailMap(hmap, { reduced, isTouch, cleanups });
    const hailTime = $('[data-hail-time]', page);
    if (hailTime) {
      const upd = () => (hailTime.textContent = new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Riyadh' }));
      upd();
      const id = setInterval(upd, 15000);
      cleanups.push(() => clearInterval(id));
    }
    const ctForm = $('[data-ct-form]', page);
    if (ctForm) {
      /* اختيار الخدمات: زر «خدماتنا» يفتح كل الخدمات ويحدد العميل ما يحتاجه */
      const sv = $('[data-ct-sv]', ctForm);
      if (sv) {
        const btn = $('[data-ct-sv-btn]', sv);
        const sum = $('[data-ct-sv-sum]', sv);
        const sel = $('[data-ct-sv-sel]', sv);
        const boxes = $$('input[name="svc"]', sv);
        const setOpen = (o) => { sv.classList.toggle('is-open', o); btn.setAttribute('aria-expanded', o ? 'true' : 'false'); };
        const render = () => {
          const on = boxes.filter((b) => b.checked);
          const n = on.length;
          sum.textContent = n === 0 ? 'اضغط واختر الخدمات التي تحتاجها' : n === 1 ? 'تم اختيار خدمة واحدة' : n === 2 ? 'تم اختيار خدمتين' : `تم اختيار ${n} خدمات`;
          sv.classList.toggle('has-sel', on.length > 0);
          sel.textContent = '';
          on.forEach((b) => {
            const li = document.createElement('li');
            const x = document.createElement('button');
            x.type = 'button'; x.className = 'ct-sv__chip'; x.setAttribute('aria-label', `إزالة ${b.value}`);
            x.textContent = b.value;
            const ic = document.createElement('span'); ic.setAttribute('aria-hidden', 'true'); ic.textContent = '×';
            x.appendChild(ic);
            x.addEventListener('click', () => { b.checked = false; render(); });
            li.appendChild(x); sel.appendChild(li);
          });
        };
        btn.addEventListener('click', () => setOpen(!sv.classList.contains('is-open')));
        $('[data-ct-sv-done]', sv).addEventListener('click', () => { setOpen(false); btn.focus({ preventScroll: true }); });
        boxes.forEach((b) => b.addEventListener('change', render));
        render();
      }
      /* اختيار الباقة: يأتي من زر «اطلب الباقة» (أو ?plan=) ويكتب الرسالة مباشرة */
      const pl = $('[data-ct-pl]', ctForm);
      if (pl) {
        const radios = $$('input[name="plan"]', pl);
        const clr = $('[data-ct-pl-clear]', pl);
        const ta = $('textarea[name="msg"]', ctForm);
        const info = {
          silver: ['الباقة الفضية', '4,000', '24,000'],
          gold: ['الباقة الذهبية', '7,500', '45,000'],
          partner: ['مسار الشراكة', '12,000', '72,000'],
        };
        const text = (k) => `أرغب في الاشتراك في ${info[k][0]} بقيمة ${info[k][1]} ريال شهريا لمدة 6 أشهر (الإجمالي ${info[k][2]} ريال)، وأود التواصل لإتمام التعاقد.`;
        let auto = '';
        const apply = () => {
          const r = radios.find((x) => x.checked);
          clr.hidden = !r;
          if (!r) { if (ta.value === auto) ta.value = ''; auto = ''; ta.dispatchEvent(new Event('input', { bubbles: true })); return; }
          if (!ta.value.trim() || ta.value === auto) { auto = text(r.value); ta.value = auto; ta.dispatchEvent(new Event('input', { bubbles: true })); }
        };
        radios.forEach((r) => r.addEventListener('change', apply));
        clr.addEventListener('click', () => { radios.forEach((x) => (x.checked = false)); apply(); });
        const want = window.__masarPlan || new URLSearchParams(location.search).get('plan') || '';
        window.__masarPlan = '';
        const hit = radios.find((x) => x.value === want);
        if (hit) {
          hit.checked = true; apply();
          if (!reduced) gsap.fromTo(hit.closest('.ct-pl__o'), { scale: 0.96 }, { scale: 1, duration: 0.7, ease: 'back.out(2)' });
        }
        ctForm.dataset.plan = '1';
      }
      const note = $('[data-ct-note]', ctForm);
      const btn = $('[data-ct-send]', ctForm);
      const lbl = $('[data-ct-label]', ctForm);
      const ico = $('[data-ct-ico]', ctForm);
      const idleIco = ico.innerHTML;
      const SPIN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true" class="ct-send__spin"><path d="M12 3a9 9 0 1 0 9 9" /></svg>';
      const CHECK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="ct-send__check"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>';
      const setState = (st, text, icon) => {
        btn.dataset.state = st;
        btn.disabled = st === 'loading';
        btn.setAttribute('aria-busy', st === 'loading' ? 'true' : 'false');
        lbl.textContent = text;
        ico.innerHTML = icon;
      };
      const say = (t, bad) => { if (note) { note.textContent = t; note.classList.toggle('is-bad', !!bad); } };
      const openedAt = Date.now();
      let idleTimer = 0;
      cleanups.push(() => clearTimeout(idleTimer));
      const mark = (n) => { const el = $(`[name="${n}"]`, ctForm); if (el) el.closest('.ct-f')?.classList.add('is-bad'); };
      const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

      ctForm.addEventListener('submit', async (ev) => {
        ev.preventDefault();
        if (btn.dataset.state === 'loading' || btn.dataset.state === 'success') return;
        const f = new FormData(ctForm);
        const v = (k) => String(f.get(k) || '').trim();
        $$('.ct-f', ctForm).forEach((el) => el.classList.remove('is-bad'));
        say('');
        const miss = [];
        if (v('name').length < 2) miss.push('name');
        if (v('msg').length < 5) miss.push('msg');
        if (!v('phone') && !v('email')) miss.push('phone', 'email');
        if (v('email') && !EMAIL_RE.test(v('email'))) miss.push('email');
        if (miss.length) {
          miss.forEach(mark);
          say(miss.includes('name') || miss.includes('msg') ? 'فضلا اكتب اسمك ووصفا مختصرا لمشروعك.' : v('email') && !EMAIL_RE.test(v('email')) ? 'البريد الإلكتروني غير صحيح.' : 'اترك رقم جوالك أو بريدك حتى نتواصل معك.', true);
          return;
        }
        const planKey = (($('input[name="plan"]:checked', ctForm) || {}).value) || '';
        const planName = planKey ? ({ silver: 'الباقة الفضية', gold: 'الباقة الذهبية', partner: 'مسار الشراكة' })[planKey] : '';
        const needs = $$('input[name="svc"]:checked', ctForm).map((c) => c.value).join('، ');
        clearTimeout(idleTimer);
        setState('loading', 'جاري إرسال رسالتك…', SPIN);
        try {
          const res = await fetch('/api/contact', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name: v('name'), phone: v('phone'), email: v('email'), company: v('company'), plan: planName, needs, msg: v('msg'), website: v('website'), t: openedAt }),
          });
          const data = await res.json().catch(() => ({}));
          if (!res.ok || !data.ok) {
            const e = new Error(data.error || 'failed'); e.status = res.status; e.fields = data.fields; throw e;
          }
          setState('success', 'تم إرسال رسالتك', CHECK);
          say('وصلتنا رسالتك، وسنتواصل معك في أقرب وقت.');
          ctForm.reset();
          $$('input[type="checkbox"], input[type="radio"]', ctForm).forEach((i) => i.dispatchEvent(new Event('change', { bubbles: true })));
          idleTimer = setTimeout(() => { setState('idle', 'أرسل رسالتك', idleIco); say(''); }, 8000);
        } catch (e) {
          setState('idle', 'أرسل رسالتك', idleIco);
          (e.fields || []).forEach(mark);
          say(
            e.status === 429 ? 'محاولات كثيرة خلال وقت قصير، حاول بعد قليل.'
            : e.status === 422 ? 'راجع بياناتك وأعد المحاولة.'
            : 'تعذر إرسال رسالتك الآن. أعد المحاولة، أو راسلنا عبر واتساب أو البريد.',
            true
          );
        }
      });
    }

    /* about: the path fills as you scroll and lights the steps in order */
    $$('[data-pth]', page).forEach((sec) => {
      const steps = $$('.pth__step', sec);
      const set = (p) => steps.forEach((st, i) => st.classList.toggle('is-on', p >= i / (steps.length - 1) - 0.04));
      if (reduced) { sec.style.setProperty('--p', 1); steps.forEach((st) => st.classList.add('is-on')); return; }
      set(0);
      gsap.fromTo(sec, { '--p': 0 }, {
        '--p': 1, ease: 'none',
        scrollTrigger: { trigger: $('.pth', sec), start: 'top 70%', end: 'bottom 62%', scrub: S(0.6), onUpdate: (self) => set(self.progress) },
      });
    });

    /* about: three cards - one opens and pushes the others aside */
    $$('[data-tri]', page).forEach((box) => {
      const cs = $$('.tri__c', box);
      let t = 0;
      const open = (i) => cs.forEach((c, k) => { c.classList.toggle('is-on', k === i); c.setAttribute('aria-expanded', k === i ? 'true' : 'false'); });
      cs.forEach((c, i) => {
        c.addEventListener('click', () => open(i));
        c.addEventListener('focus', () => open(i));
        if (!isTouch) {
          c.addEventListener('pointerenter', () => { clearTimeout(t); t = setTimeout(() => open(i), 130); });
          c.addEventListener('pointerleave', () => clearTimeout(t));
        }
      });
      cleanups.push(() => clearTimeout(t));
      if (!reduced) gsap.from(cs, { y: 70, opacity: 0, duration: 1.1, stagger: 0.14, ease: 'power3.out', scrollTrigger: { trigger: box, start: 'top 85%', once: true } });
    });

    /* about: a route draws itself through the step nodes; a pin travels it */
    $$('[data-pj]', page).forEach((box) => {
      const svg = $('.pj__svg', box), ghost = $('.pj__ghost', box), line = $('.pj__line', box), pin = $('.pj__pin', box), ring = $('.pj__ring', box);
      const steps = $$('.pj__s', box), nodes = $$('.pj__node', box);
      let L = 1, fr = [], prog = 0, ready = false, ys = [];
      /* تدرج المسار: من التيفاني (لون الهوية) إلى الكحلي، نقطة بعد نقطة */
      const CA = [24, 173, 169], CB = [3, 36, 68];
      const mix = (t) => `rgb(${CA.map((a, k) => Math.round(a + (CB[k] - a) * Math.max(0, Math.min(1, t)))).join(',')})`;
      const stepT = (i) => (steps.length > 1 ? i / (steps.length - 1) : 0);
      steps.forEach((st, i) => { st.style.setProperty('--pc', mix(stepT(i))); st.style.setProperty('--pc2', mix(stepT(i) + 0.14)); });
      const update = (p) => {
        prog = p;
        if (!ready) return;
        line.style.strokeDashoffset = L * (1 - p);
        const q = line.getPointAtLength(L * p);
        pin.setAttribute('cx', q.x); pin.setAttribute('cy', q.y); ring.setAttribute('cx', q.x); ring.setAttribute('cy', q.y);
        if (ys.length > 1) {
          const col = mix((q.y - ys[0]) / (ys[ys.length - 1] - ys[0]));
          pin.style.stroke = col; ring.style.stroke = col;
        }
        steps.forEach((st, i) => st.classList.toggle('is-on', p >= (fr[i] || 0) - 0.015));
      };
      const build = () => {
        const b = box.getBoundingClientRect();
        svg.setAttribute('viewBox', `0 0 ${b.width} ${b.height}`);
        const pts = nodes.map((nd) => { const r = nd.getBoundingClientRect(); return [r.left - b.left + r.width / 2, r.top - b.top + r.height / 2]; });
        let d = `M${pts[0][0]} ${Math.max(0, pts[0][1] - 60)} L${pts[0][0]} ${pts[0][1]}`;
        for (let i = 1; i < pts.length; i++) {
          const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], m = (y0 + y1) / 2;
          d += ` C${x0} ${m} ${x1} ${m} ${x1} ${y1}`;
        }
        ghost.setAttribute('d', d); line.setAttribute('d', d);
        ys = pts.map((pt) => pt[1]);
        let defs = svg.querySelector('defs');
        if (!defs) { defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs'); svg.prepend(defs); }
        if (!b.height) return;
        const stops = [[0, 0], ...ys.map((y, i) => [Math.max(0, Math.min(1, y / b.height)), stepT(i)]), [1, 1]]
          .map(([o, t], i, arr) => `<stop offset="${i === 0 ? 0 : i === arr.length - 1 ? 1 : o}" stop-color="${mix(i === 0 ? 0 : t)}"/>`).join('');
        defs.innerHTML = `<linearGradient id="pjGrad" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="${b.height}">${stops}</linearGradient>`;
        line.style.stroke = 'url(#pjGrad)';
        L = line.getTotalLength();
        line.style.strokeDasharray = L;
        ready = true;
        fr = pts.map((pt) => { let lo = 0, hi = L; for (let k = 0; k < 22; k++) { const mid = (lo + hi) / 2; line.getPointAtLength(mid).y < pt[1] ? (lo = mid) : (hi = mid); } return lo / L; });
        update(reduced ? 1 : prog);
      };
      requestAnimationFrame(build);
      const ro = new ResizeObserver(build);
      ro.observe(box);
      cleanups.push(() => ro.disconnect());
      if (!reduced) {
        ScrollTrigger.create({ trigger: box, start: 'top 68%', end: 'bottom 58%', scrub: S(0.6), onUpdate: (self) => update(self.progress) });
      }
    });

    /* about: compass — needle, content and selectors stay in sync (click / auto-cycle) */
    $$('[data-cmp]', page).forEach((box) => {
      const items = JSON.parse(box.dataset.items);
      const n = items.length;
      const dots = $$('.cmp__dot', box);
      const needle = $('.cmp__needle', box);
      const seg = $('.cmp2__seg', box);
      const segBtns = $$('.cmp2__seg button', box);
      const valBox = $('.cmp2__vals', box);
      const valBtns = $$('.cmp2__vals button', box);
      const tEl = $('[data-t]', box), pEl = $('[data-p]', box), cEl = $('[data-cnt]', box);
      let cur = 0, timer = 0, hold = false;
      const groupOf = (i) => (i < 2 ? i : 2);
      gsap.set(needle, { svgOrigin: '260 260', rotation: 0 });
      const sync = (i) => {
        dots.forEach((d, k) => d.classList.toggle('is-on', k === i));
        seg.style.setProperty('--gi', groupOf(i));
        segBtns.forEach((b, k) => b.classList.toggle('is-on', k === groupOf(i)));
        valBox.classList.toggle('is-show', i >= 2);
        valBtns.forEach((b, k) => b.classList.toggle('is-on', k === i - 2));
      };
      const fill = (i) => { tEl.textContent = items[i].t; pEl.textContent = items[i].p; cEl.textContent = '0' + (i + 1); };
      const go = (i) => {
        if (i === cur) return;
        cur = i;
        sync(i);
        const a = (i * 360) / n;
        if (reduced) { gsap.set(needle, { rotation: a }); fill(i); return; }
        gsap.to(needle, { rotation: a + '_short', duration: 1.5, ease: 'elastic.out(1, 0.5)', overwrite: true });
        gsap.to([tEl, pEl], {
          opacity: 0, y: -14, duration: 0.22, ease: 'power2.in', overwrite: true,
          onComplete: () => {
            fill(i);
            gsap.fromTo([tEl, pEl], { opacity: 0, y: 24, filter: 'blur(6px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.75, ease: 'power3.out', stagger: 0.09, overwrite: true });
          },
        });
      };
      sync(0);
      segBtns.forEach((b, k) => b.addEventListener('click', () => go(k)));
      valBtns.forEach((b, k) => b.addEventListener('click', () => go(2 + k)));
      dots.forEach((d, k) => d.addEventListener('click', () => go(k)));
      box.addEventListener('pointerenter', () => { hold = true; });
      box.addEventListener('pointerleave', () => { hold = false; });
      if (!reduced) {
        ScrollTrigger.create({
          trigger: box, start: 'top 78%', once: true,
          onEnter: () => {
            gsap.fromTo(needle, { rotation: -360 }, { rotation: 0, duration: 2.4, ease: 'power3.out', overwrite: true });
            timer = setInterval(() => { if (!hold) go((cur + 1) % n); }, 5000);
          },
        });
        cleanups.push(() => clearInterval(timer));
      }
    });

    /* media parallax (svg inside masks) */
    $$('[data-card-media]', page).forEach((m) => {
      if (m.closest('[data-hscroll]')) return;
      const svg = $('.art__svg', m);
      gsap.fromTo(svg, { '--py': '-7%' }, { '--py': '7%', ease: 'none', scrollTrigger: { trigger: m, start: 'top bottom', end: 'bottom top', scrub: S(true) } });
      gsap.fromTo(m, { clipPath: 'inset(12% 8% 12% 8% round 40px)' }, { clipPath: 'inset(0% 0% 0% 0% round 28px)', ease: 'none', scrollTrigger: { trigger: m, start: 'top 95%', end: 'top 40%', scrub: S(true) } });
    });

    /* new home hero */
    const h2 = $('.hero2', page);
    if (h2) {
      const chips = $$('.chip-img', h2);
      const rots = [-5, 4.5, -3.5];
      gsap.set(chips, { scale: 0, rotate: (i) => rots[i] * 3 });
      gsap.timeline({ delay: introDelay + 0.55 })
        .to(chips, { scale: 1, rotate: (i) => rots[i], duration: 1.2, stagger: 0.16, ease: 'back.out(1.7)' }, 0)
        .fromTo($$('[data-h-fade]', h2), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1, stagger: 0.12, ease: 'power3.out' }, 0.8);
      chips.forEach((c, i) => gsap.to(c, { y: i === 0 ? -6 : i === 1 ? 8 : 4, duration: 2.6 + i * 0.4, repeat: -1, yoyo: true, ease: 'sine.inOut' }));
      $$('.blob', h2).forEach((b, i) => {
        gsap.fromTo(b, { opacity: 0, scale: 0.9 }, { opacity: 0.7, scale: 1, duration: 2, ease: 'power3.out', delay: introDelay });
        gsap.to(b, { yPercent: i ? -7 : 8, ease: 'none', scrollTrigger: { trigger: h2, start: 'top top', end: 'bottom top', scrub: S(1) } });
      });
      gsap.to($('.hero2__wrap', h2), { yPercent: -8, opacity: 0.15, ease: 'none', scrollTrigger: { trigger: h2, start: '40% top', end: 'bottom top', scrub: S(true) } });
      if (!isTouch) {
        const bx = $$('.blob', h2).map((b, i) => ({ x: gsap.quickTo(b, 'x', { duration: 1.6, ease: 'power3' }), k: i ? -26 : 34 }));
        const ds = $$('.hd', h2).map((d) => ({ x: gsap.quickTo(d, 'x', { duration: 1.4, ease: 'power3' }), y: gsap.quickTo(d, 'y', { duration: 1.4, ease: 'power3' }), k: +d.dataset.depth || 1 }));
        const mm = (e) => { const nx = e.clientX / innerWidth - 0.5, ny = e.clientY / innerHeight - 0.5; bx.forEach(({ x, k }) => x(nx * k)); ds.forEach(({ x, y, k }) => { x(nx * 26 * k); y(ny * 20 * k); }); };
        window.addEventListener('mousemove', mm);
        cleanups.push(() => window.removeEventListener('mousemove', mm));
      }
    }

    /* float section: cards drift up over the headline, then get pulled up */
    initFloatSection($('[data-up]', page), { reduced, isTouch, cleanups });

    initImpactVideo($('[data-impact-vid]', page), { reduced, cleanups });
    initWorksGallery($('[data-wg]', page), { reduced, cleanups });
    initPlans($('[data-pk]', page), { reduced, cleanups });
    initWorkPage(page.matches('[data-wp]') ? page : $('[data-wp]', page), { gsap, ScrollTrigger, reduced, isTouch, cleanups, header });

    /* cases: second column drifts for depth */
    $$('.ccase:nth-child(even)', page).forEach((c) => {
      gsap.fromTo(c, { y: 0 }, { y: -50, ease: 'none', scrollTrigger: { trigger: c, start: 'top bottom', end: 'bottom top', scrub: S(true) } });
    });

    /* locations: live clocks */
    const tzs = $$('[data-tz]', page);
    if (tzs.length) {
      const tick = () => tzs.forEach((el) => (el.textContent = new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: el.dataset.tz })));
      tick();
      const id = setInterval(tick, 20000);
      cleanups.push(() => clearInterval(id));
    }

    /* hero */
    const hero = $('.hero', page);
    if (hero) {
      const lines = $$('.line__in', hero);
      const u = $('.hero__title u', hero);
      const tl = gsap.timeline({ delay: introDelay, defaults: { ease: 'power4.out' } });
      gsap.set(lines, { yPercent: 115 });
      tl.to(lines, { yPercent: 0, duration: 1.5, stagger: 0.14 }, 0)
        .fromTo($$('[data-hero-fade]', hero), { opacity: 0, y: 30 }, { opacity: (i, el) => (el.classList.contains('hero__eyebrow') ? 0.7 : 1), y: 0, duration: 1.1, stagger: 0.12 }, 0.5)
        .fromTo($$('.shape', hero), { scale: 0, opacity: 0 }, { scale: 1, opacity: (i) => (i === 0 ? 0.95 : 1), duration: 1.6, stagger: 0.15, ease: 'elastic.out(1,.6)' }, 0.3);
      u && tl.fromTo(u, { '--u': 0 }, { '--u': 1, duration: 1.1, ease: 'power3.inOut' }, 1.1);

      // parallax with scroll
      gsap.to($('.hero__shapes', hero), { yPercent: 22, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: S(true) } });
      gsap.to($('.hero__title', hero), { yPercent: -12, opacity: 0.2, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: S(true) } });

      // mouse parallax
      if (!isTouch) {
        const shapes = $$('.shape', hero).map((s) => ({
          s, depth: +s.dataset.depth,
          x: gsap.quickTo(s, 'x', { duration: 1.2, ease: 'power3' }),
          y: gsap.quickTo(s, 'y', { duration: 1.2, ease: 'power3' }),
        }));
        const mv = (e) => {
          const nx = e.clientX / innerWidth - 0.5, ny = e.clientY / innerHeight - 0.5;
          shapes.forEach(({ depth, x, y }) => { x(nx * depth * 3); y(ny * depth * 3); });
        };
        window.addEventListener('mousemove', mv);
        cleanups.push(() => window.removeEventListener('mousemove', mv));
      }
    }

    /* full-screen accordion: exactly one card per scroll gesture */
    $$('[data-acc]', page).forEach((acc) => {
      const sec = acc.closest('.work');
      const cards = $$('.acc__card', acc);
      const counter = $('[data-acc-count]', sec);
      const N = cards.length;
      let idx = 0, engaged = false, stepping = false, gliding = false;

      const setIdx = (i) => {
        idx = i;
        cards.forEach((c, k) => c.classList.toggle('is-active', k === i));
        if (counter) counter.textContent = `0${i + 1} / 0${N}`;
      };
      const setAw = () => {
        if (innerWidth <= 1180) return acc.style.removeProperty('--aw');
        const cw = parseFloat(getComputedStyle(cards[0]).flexBasis) || 90;
        const st = getComputedStyle(acc);
        const inner = acc.clientWidth - parseFloat(st.paddingLeft) - parseFloat(st.paddingRight);
        acc.style.setProperty('--aw', inner - (N - 1) * (cw + 10) + 'px');
      };
      setAw();
      ScrollTrigger.addEventListener('refresh', setAw);
      const topY = () => sec.getBoundingClientRect().top + window.scrollY;
      const ease = (t) => 1 - Math.pow(1 - t, 4);

      const release = (dir) => {
        obs.disable();
        engaged = false;
        gliding = true;
        lenis.start();
        const target = dir === 'down' ? topY() + sec.offsetHeight : Math.max(0, topY() - innerHeight);
        lenis.scrollTo(target, { duration: 1.2, easing: ease, lock: true, force: true, onComplete: () => (gliding = false) });
      };
      const go = (dir) => {
        if (stepping || !engaged) return;
        const n = idx + dir;
        if (n < 0) return release('up');
        if (n >= N) return release('down');
        stepping = true;
        setIdx(n);
        gsap.delayedCall(1.3, () => (stepping = false));
      };
      // one wheel / swipe gesture = exactly one step
      const obs = { on: false, enable() { this.on = true; }, disable() { this.on = false; } };
      const onWheel = (e) => {
        if (!obs.on) return;
        e.preventDefault();
        if (Math.abs(e.deltaY) < 3) return;
        go(e.deltaY > 0 ? 1 : -1);
      };
      let ty = 0;
      const onTS = (e) => { ty = e.touches[0].clientY; };
      const onTM = (e) => {
        if (!obs.on) return;
        e.preventDefault();
        const d = ty - e.touches[0].clientY;
        if (Math.abs(d) > 36) { ty = e.touches[0].clientY; go(d > 0 ? 1 : -1); }
      };
      window.addEventListener('wheel', onWheel, { passive: false });
      window.addEventListener('touchstart', onTS, { passive: true });
      window.addEventListener('touchmove', onTM, { passive: false });

      const engage = (dir) => {
        if (engaged || gliding) return;
        engaged = true;
        gliding = true;
        setIdx(dir === 'down' ? 0 : N - 1);
        lenis.scrollTo(topY(), {
          duration: 1, easing: ease, lock: true, force: true,
          onComplete: () => {
            lenis.stop();
            obs.enable();
            stepping = true;
            gsap.delayedCall(0.6, () => (stepping = false));
            gliding = false;
          },
        });
      };
      ScrollTrigger.create({
        trigger: sec, start: 'top 72%', end: 'bottom 28%',
        onEnter: () => engage('down'), onEnterBack: () => engage('up'),
      });
      cards.forEach((c, k) => c.addEventListener('click', (e) => { if (engaged && !e.target.closest('a')) setIdx(k); }));
      window.addEventListener('keydown', (e) => {
        if (!engaged) return;
        if (e.key === 'ArrowDown' || e.key === 'PageDown') go(1);
        if (e.key === 'ArrowUp' || e.key === 'PageUp') go(-1);
      });
      cleanups.push(() => {
        obs.disable();
        ScrollTrigger.removeEventListener('refresh', setAw);
        window.removeEventListener('wheel', onWheel);
        window.removeEventListener('touchstart', onTS);
        window.removeEventListener('touchmove', onTM);
        lenis.start();
      });
    });

    /* winding trail behind sections 2-4 */
    SHOW_TRAIL && $$('[data-trail]', page).forEach((trail) => initTrail(trail, cleanups));

    /* counters */
    $$('[data-count]', page).forEach((el) => {
      const target = +el.dataset.count, suf = el.dataset.suffix || '';
      const o = { v: 0 };
      ScrollTrigger.create({
        trigger: el, start: 'top 90%', once: true,
        onEnter: () => gsap.to(o, { v: target, duration: 2.4, ease: 'power3.out', onUpdate: () => (el.textContent = Math.round(o.v) + suf) }),
      });
    });

    /* stacked process cards */
    const cards = $$('[data-stack]', page);
    cards.forEach((c, i) => {
      c.style.setProperty('--i', i);
      const next = cards[i + 1];
      if (!next) return;
      gsap.fromTo(c, { scale: 1, filter: 'brightness(1)' }, {
        scale: 0.92, filter: 'brightness(0.9)', ease: 'none',
        scrollTrigger: { trigger: next, start: 'top bottom-=60', end: 'top top+=' + (130 + (i + 1) * 24), scrub: S(true) },
      });
    });

    /* marquees reacting to scroll velocity */
    $$('[data-marquee]', page).forEach((m, idx) => {
      const track = $('.marquee__track', m);
      const group = $('.marquee__group', m);
      const dir = m.dataset.dir !== undefined ? Number(m.dataset.dir) : idx % 2 ? 1 : -1;
      const base = +m.dataset.speed || 70;
      let x = 0, boost = 0, w = group.offsetWidth, visible = true;
      const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { rootMargin: '120px' });
      io.observe(m);
      const ro = new ResizeObserver(() => (w = group.offsetWidth));
      ro.observe(group);
      cleanups.push(() => { io.disconnect(); ro.disconnect(); });
      const tick = (t, dt) => {
        if (!visible) return;
        if (m.hasAttribute('data-pause-hover') && !isTouch && m.matches(':hover')) return;
        boost += (lenis.velocity - boost) * 0.1;
        x += (dir * base + boost * 14 * (dir < 0 ? -1 : 1) * -1) * (dt / 1000);
        if (x <= -w) x += w;
        if (x > 0) x -= w;
        track.style.transform = `translate3d(${x}px,0,0)`;
      };
      /* سحب بالماوس/اللمس وعجلة أفقية: يعمل فقط على الشرائط الموسومة data-drag، مع قصور ذاتي بعد الإفلات */
      if (m.hasAttribute('data-drag')) {
        let down = false, moved = 0, lastX = 0, lastT = 0, vel = 0, inertia = 0, resumeAt = 0;
        const idle = (+m.dataset.idle || 0) * 1000;   /* بعد آخر تحريك يدوي ينتظر هذه المدة ثم يكمل الدوران التلقائي من مكانه */
        const touched = () => { resumeAt = performance.now() + idle; };
        const wrap = () => { if (x <= -w) x += w; if (x > 0) x -= w; track.style.transform = `translate3d(${x}px,0,0)`; };
        const onDown = (e) => {
          if (e.pointerType === 'mouse' && e.button !== 0) return;
          down = true; touched(); moved = 0; lastX = e.clientX; lastT = performance.now(); vel = 0; inertia = 0;
          m.classList.add('is-drag');
        };
        const onMove = (e) => {
          if (!down) return;
          const dx = e.clientX - lastX, now = performance.now();
          lastX = e.clientX; moved += Math.abs(dx);
          vel = dx / Math.max(1, now - lastT); lastT = now;
          x += dx; wrap();
        };
        const onUp = () => {
          if (!down) return;
          down = false; touched(); m.classList.remove('is-drag');
          inertia = Math.max(-3, Math.min(3, vel)) * 16;
        };
        const onClickCap = (e) => { if (moved > 6) { e.preventDefault(); e.stopPropagation(); moved = 0; } };
        const onWheel = (e) => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) { x -= e.deltaX; inertia = 0; touched(); wrap(); } };
        const glide = () => {
          if (down) { return; }
          if (Math.abs(inertia) > 0.05) { x += inertia; inertia *= 0.94; wrap(); }
        };
        m.addEventListener('pointerdown', onDown);
        window.addEventListener('pointermove', onMove);
        window.addEventListener('pointerup', onUp);
        window.addEventListener('pointercancel', onUp);
        m.addEventListener('click', onClickCap, true);
        m.addEventListener('wheel', onWheel, { passive: true });
        gsap.ticker.add(glide);
        /* أثناء السحب أو الانزلاق يتوقف الدوران التلقائي */
        const origTick = tick;
        gsap.ticker.remove(tick);
        const guarded = (t, dt) => { if (down || Math.abs(inertia) > 0.05 || performance.now() < resumeAt) return; origTick(t, dt); };
        gsap.ticker.add(guarded);
        cleanups.push(() => {
          gsap.ticker.remove(glide); gsap.ticker.remove(guarded);
          m.removeEventListener('pointerdown', onDown); window.removeEventListener('pointermove', onMove);
          window.removeEventListener('pointerup', onUp); window.removeEventListener('pointercancel', onUp);
          m.removeEventListener('click', onClickCap, true); m.removeEventListener('wheel', onWheel);
        });
        return;
      }
      gsap.ticker.add(tick);
      cleanups.push(() => gsap.ticker.remove(tick));
    });

    /* footer giant text */
    const giant = $('.footer__giant', page);
    if (giant) gsap.fromTo(giant, { yPercent: 55 }, { yPercent: 14, ease: 'none', scrollTrigger: { trigger: '.footer', start: 'top bottom', end: 'bottom bottom', scrub: S(true) } });

    /* magnetic elements */
    if (false) {
      $$('[data-magnetic]', page).forEach((el) => {
        const qx = gsap.quickTo(el, 'x', { duration: 0.9, ease: 'elastic.out(1,.45)' });
        const qy = gsap.quickTo(el, 'y', { duration: 0.9, ease: 'elastic.out(1,.45)' });
        el.addEventListener('mousemove', (e) => {
          const r = el.getBoundingClientRect();
          qx((e.clientX - (r.left + r.width / 2)) * 0.35);
          qy((e.clientY - (r.top + r.height / 2)) * 0.35);
        });
        el.addEventListener('mouseleave', () => { qx(0); qy(0); });
      });
    }

    /* chips */
    $$('.chip', page).forEach((c) => c.addEventListener('click', () => c.classList.toggle('is-on')));

    /* clock */
    const clock = $('#clock', page);
    if (clock) {
      const upd = () => (clock.textContent = new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }));
      upd();
      const id = setInterval(upd, 1000 * 20);
      cleanups.push(() => clearInterval(id));
    }

    /* to-top / anchor */
    $$('[data-to-top]', page).forEach((b) => b.addEventListener('click', () => lenis.scrollTo(0, { duration: 2.2, easing: (t) => 1 - Math.pow(1 - t, 4) })));
    $$('[data-scroll-to]', page).forEach((a) =>
      a.addEventListener('click', (e) => {
        e.preventDefault();
        lenis.scrollTo(a.dataset.scrollTo, { duration: 1.8, offset: 0 });
      })
    );
  }, app);

  requestAnimationFrame(() => ScrollTrigger.refresh());
  /* الخطوط والصور تغيّر الأبعاد بعد أول قياس؛ نعيد حساب مواضع الـtriggers مرة واحدة حين تستقر */
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
}

/* ------------------------------------------------------------------ */
/* Router + page transition                                            */
/* ------------------------------------------------------------------ */
const normalize = (p) => (p.replace(/\/+$/, '') || '/').toLowerCase();
let current = normalize(location.pathname);
let busy = false;
let started = false;
let pending = null;

function afterSwap() {
  current = normalize(location.pathname);
  setActiveNav(current);
}

async function go(path) {
  path = normalize(String(path).split('?')[0]);
  if (!routes[path]) path = '/';
  if (busy) return;
  if (path === current) { lenis.scrollTo(0, { duration: 1.4 }); return; }
  busy = true;
  const title = routes[path]().match(/data-title="([^"]+)"/)?.[1] || '';

  const curtain = $('.curtain');
  const pa = $('.curtain__svg--a path'), pb = $('.curtain__svg--b path');
  const labelWrap = $('.curtain__label span');
  const bar = $('.curtain__bar');
  labelWrap.textContent = title;
  lenis.stop();
  gsap.set(curtain, { visibility: 'visible', pointerEvents: 'all' });

  /* لوح بحافة منحنية: يصعد من الأسفل ثم يخرج لأعلى */
  const drawIn = (el, o) => el.setAttribute('d', `M0 100 V${o.t} Q50 ${o.t - o.b} 100 ${o.t} V100 Z`);
  const drawOut = (el, o) => el.setAttribute('d', `M0 0 V${o.t} Q50 ${o.t - o.b} 100 ${o.t} V0 Z`);
  const sweep = (tl, el, draw, from, to, at, dur, bulge) => {
    const o = { t: from, b: 0 };
    const u = () => draw(el, o);
    u();
    tl.to(o, { t: to, b: bulge * 0.45, duration: dur, ease: 'power2.inOut', onUpdate: u }, at)
      .to(o, { b: 0, duration: dur * 0.4, ease: 'power2.out', onUpdate: u }, at + dur * 0.6);
  };

  gsap.set(labelWrap, { yPercent: 120 });
  gsap.set(bar, { opacity: 0 });
  gsap.set(bar, { scaleX: 0 });
  const tl = gsap.timeline();
  const SWEEP = 0.52;
  sweep(tl, pa, drawIn, 101, -1, 0, SWEEP, 22);
  sweep(tl, pb, drawIn, 101, -1, 0.07, SWEEP, 16);
  tl.to($('.page', app), { y: -72, scale: 0.98, opacity: 0.45, duration: 0.48, ease: 'power2.inOut' }, 0)
    .to(labelWrap, { yPercent: 0, duration: 0.42, ease: 'power3.out' }, 0.32)
    .to(bar, { opacity: 1, scaleX: 1, duration: 0.45, ease: 'power2.out' }, 0.38);

  await tl;

  closeMenu(true);
  header.classList.remove('is-hidden', 'is-solid');
  // let Next.js render the new route, then continue once it has mounted
  await new Promise((res) => { pending = res; router.push(path, { scroll: false }); });
  afterSwap();
  lenis.scrollTo(0, { immediate: true, force: true });
  window.scrollTo(0, 0);
  introDelay = 0.28;
  initPage();
  gsap.delayedCall(0.85, () => (introDelay = 0));

  const out = gsap.timeline({
    onComplete: () => {
      gsap.set(curtain, { visibility: 'hidden', pointerEvents: 'none' });
      lenis.start();
      busy = false;
    },
  });
  out.to(labelWrap, { yPercent: -120, duration: 0.32, ease: 'power3.in' }, 0.08)
    .to(bar, { opacity: 0, scaleX: 0, duration: 0.22 }, 0.08);
  sweep(out, pb, drawOut, 101, -1, 0.12, SWEEP, 16);
  sweep(out, pa, drawOut, 101, -1, 0.22, SWEEP, 22);
}

/* called by the page component every time a route has been mounted */
function pageReady() {
  if (pending) { const r = pending; pending = null; r(); return; }
  if (!started || busy) return;
  // browser back / forward
  afterSwap();
  closeMenu(true);
  header.classList.remove('is-hidden', 'is-solid');
  lenis.scrollTo(0, { immediate: true, force: true });
  window.scrollTo(0, 0);
  initPage();
}

const onDocClick = (e) => {
  const a = e.target.closest('a[data-link]');
  if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
  e.preventDefault();
  /* لمسة وقعت أثناء التمرير أو بعده مباشرة هدفها إيقاف الحركة فقط، لا فتح الرابط */
  if (isTouch && performance.now() - lastScrollAt < 350) return;
  window.__masarPlan = a.dataset.plan || '';
  go(a.getAttribute('href'));
};
document.addEventListener('click', onDocClick);
history.scrollRestoration = 'manual';

/* ------------------------------------------------------------------ */
/* Preloader                                                           */
/* ------------------------------------------------------------------ */
function preload() {
  setActiveNav(current);
  const start = () => {
    introDelay = 0.1;
    body.classList.remove('is-loading');
    started = true;
    initPage();
    gsap.delayedCall(1.2, () => (introDelay = 0));
    lenis.start();
  };
  document.fonts?.ready.then(start) ?? start();
}

initCursor();
preload();

return {
  pageReady,
  destroy() {
    document.removeEventListener('click', onDocClick);
    ctx?.revert();
    cleanups.forEach((fn) => fn());
    lenis.destroy();
  },
};
}
