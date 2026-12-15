import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * قسم الجملة المضيئة.
 *
 * التسلسل (كله دوال مستمرة في تقدم السكرول p، فلا قفزات ولا وقفات):
 *  1) الجملة ثابتة في مكانها وتُضاء كلمة كلمة، والأشكال تطفو لأعلى فوقها واحدا بعد الآخر.
 *  2) النص لا يتحرك حتى يعبره آخر شكل طائر.
 *  3) بعدها يتسارع النص لأعلى حتى يبلغ سرعة السكرول الطبيعية تماما عند فك التثبيت،
 *     فيكمل صعوده بلا أي تغير في السرعة.
 *  4) القسم التالي يصعد خلف النص مباشرة (هامش سالب محسوب)، فلا يبقى فراغ.
 *
 * x : مركز الشكل كنسبة من عرض المشهد (xm للموبايل)
 * v : سرعة الطفو بالنسبة لسرعة السكرول (0.5 = نصف سرعة السكرول)
 * rot : زاوية البداية، تهدأ مع الصعود
 * s : مضاعف الحجم
 * الترتيب في القائمة هو ترتيب عبور الأشكال فوق النص.
 */
export const FLOAT_CFG = {
  scrollVh: { desktop: 5.2, mobile: 3.1 },
  scrub: 0.3,
  /** على الموبايل تطفو الأشكال أسرع نسبيا فتتوزع على كامل ارتفاع الشاشة بدل التجمع حول النص */
  vMobile: 1.7,
  /** مدى هبوط النص عند الدخول لينزلق إلى مكانه بنفس سرعة السكرول */
  headEnter: 0.05,
  /** الفراغ بين أسفل النص والقسم التالي عند فك التثبيت (نسبة من ارتفاع الشاشة) */
  nextGap: { desktop: 0.2, mobile: 0.12 },
  /** الفراغ بين الحافة السفلية للقسم السابق وأعلى النص عند بدء التثبيت (نسبة من ارتفاع الشاشة) */
  prevGap: 0.03,
  /** أقصى سحب للهيرو داخل نفسه (نسبة من ارتفاع الشاشة) — يمنع ظهور خلفية القسم الأبيض فوق الهيرو عند أعلى الصفحة */
  maxPullIntoPrev: { desktop: 0.7, mobile: 0 },
  /** هامش آمن من حافة المشهد (نسبة من العرض) حتى لا يُقصّ المحتوى عند translateX(-50%) */
  edgeMargin: { desktop: 0.014, mobile: 0.022 },
  /** أول لحظة يعبر فيها شكل فوق النص، وهامش الأمان قبل نهاية التثبيت */
  safety: 0.012,
  /** إضاءة الكلمات: من p=from إلى p=to، كل كلمة تبقى "ساخنة" مدة soft كلمات */
  reveal: { from: 0.035, to: 0.5, soft: 2.6, min: 0.12 },
  pct: { from: 81, to: 94 },
  items: {
    cardA: { x: 0.06, xm: 0.091, v: 0.46, rot: -4, s: 1.0 },
    photo2: { x: 0.536, xm: 0.425, v: 0.56, rot: -9, s: 1.3 },
    gauge: { x: 0.315, xm: 0.95, v: 0.5, rot: -8, s: 1.15 },
    cardB: { x: 0.73, xm: 0.698, v: 0.44, rot: 5, s: 0.95 },
    photo1: { x: 0.157, xm: 0.05, v: 0.57, rot: 9, s: 1.25 },
    cardC: { x: 0.42, xm: 0.5, v: 0.47, rot: -5, s: 1.0 },
    photo3: { x: 0.623, xm: 0.647, v: 0.58, rot: 7, s: 1.4 },
    cardD: { x: 0.868, xm: 0.832, v: 0.45, rot: 3, s: 1.02 },
    stat: { x: 0.231, xm: 0.217, v: 0.5, rot: 4, s: 1.0 },
  },
};

const $ = (s, r) => r.querySelector(s);
const $$ = (s, r) => [...r.querySelectorAll(s)];
const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);

export function initFloatSection(root, { reduced, isTouch, cleanups }) {
  if (!root) return;
  const stage = $('[data-up-stage]', root);
  const head = $('[data-up-head]', root);
  const words = $$('.up__w', root);
  const items = $$('[data-up-item]', root);

  if (reduced) {
    root.classList.add('up--reduced');
    return;
  }
  root.classList.add('up--ready');

  const mobile = () => window.matchMedia('(max-width: 1180px)').matches;

  /* ارتفاع ثابت للشاشة (svh): window.innerHeight يتغير مع طي/فتح شريط سفاري فيقفز السكرول */
  const probe = document.createElement('div');
  probe.style.cssText = 'position:fixed;left:0;top:0;width:0;height:100svh;visibility:hidden;pointer-events:none';
  document.body.appendChild(probe);
  const vh = () => probe.offsetHeight || window.innerHeight;

  /* على اللمس نستخدم position:sticky بدل pin (fixed) — السكرول الأصلي يمسك القسم بلا أي اهتزاز */
  const sticky = !!isTouch;


  /* القسم التالي: يتأثر هامشه العلوي فقط */
  const hostEl = () => (root.parentElement && root.parentElement.classList.contains('pin-spacer') ? root.parentElement : root);
  const prevSection = () => hostEl().previousElementSibling;
  const nextSection = () => {
    const host = root.parentElement && root.parentElement.classList.contains('pin-spacer') ? root.parentElement : root;
    return host.nextElementSibling;
  };

  /* ---------------- قياسات (تُحسب عند التحديث فقط) ---------------- */
  const G = { H: 0, pad: 0, len: 0, T: 0.8, rec: [], textTop: 0, textH: 0, margin: 0, pull: 0 };
  const measure = () => {
    const m = mobile();
    G.H = stage.clientHeight || vh();
    G.pad = Math.max(24, G.H * 0.04);
    G.len = Math.round(vh() * FLOAT_CFG.scrollVh[m ? 'mobile' : 'desktop']);
    if (sticky) {
      root.style.height = `${Math.round(G.H + G.len)}px`;
      root.style.overflow = 'clip';
      stage.style.position = 'sticky';
      stage.style.top = '0px';
    }
    G.textTop = head.offsetTop;
    G.textH = head.offsetHeight;

    const keys = Object.keys(FLOAT_CFG.items);
    const stageW = stage.clientWidth || window.innerWidth;
    const edge = FLOAT_CFG.edgeMargin[m ? 'mobile' : 'desktop'];
    G.rec = items.map((el) => {
      const c = FLOAT_CFG.items[el.dataset.upItem];
      const h = el.offsetHeight;
      const hidden = m && el.dataset.m === '0';
      const xCfg = m ? c.xm : c.x;
      const half = el.offsetWidth / (2 * stageW);
      const lo = half + edge;
      const hi = 1 - half - edge;
      const x = lo < hi ? Math.max(lo, Math.min(hi, xCfg)) : 0.5;
      el.style.left = `${(x * 100).toFixed(4)}%`;
      const yS = G.H + G.pad;
      const yE = -(h + G.pad);
      const travel = yS - yE;
      const vE = c.v * (m ? FLOAT_CFG.vMobile : 1);
      const dur = travel / (vE * G.len);
      /* المسافة (كتقدم p) من الدخول حتى يصبح أسفل الشكل أعلى النص تماما */
      const passOffset = (yS - (G.textTop - h)) / (vE * G.len);
      return { el, c, hidden, h, yS, yE, travel, dur, passOffset, order: keys.indexOf(el.dataset.upItem), start: 0, passAt: 0 };
    });

    /* توزيع لحظات العبور بالتساوي: آخر شكل يعبر النص ثم يخرج من الأعلى قبل نهاية التثبيت */
    const vis = G.rec.filter((r) => !r.hidden).sort((a, b) => a.order - b.order);
    const last = vis[vis.length - 1];
    const exitDelta = (G.textTop + G.pad) / (last.c.v * (m ? FLOAT_CFG.vMobile : 1) * G.len);
    const P0 = Math.max(...vis.map((r) => r.passOffset));
    const Tlast = Math.max(P0 + 0.05, 1 - exitDelta - FLOAT_CFG.safety);
    vis.forEach((r, i) => {
      r.passAt = vis.length > 1 ? P0 + (i * (Tlast - P0)) / (vis.length - 1) : P0;
      r.start = r.passAt - r.passOffset;
      r.base = (p) => r.yS - (r.travel * (p - r.start)) / r.dur;
    });
    G.T = Tlast;

    /* هامش القسم التالي: يصعد خلف النص بفراغ ثابت بعد فك التثبيت */
    const D = 0.5 * (1 - G.T) * G.len;
    const textBottomEnd = G.textTop + G.textH - D;
    const gap = FLOAT_CFG.nextGap[m ? 'mobile' : 'desktop'];
    G.margin = Math.max(0, G.H - textBottomEnd - gap * G.H);
    const nx = nextSection();
    if (nx) nx.style.marginTop = `-${Math.round(G.margin)}px`;

    /* القسم السابق: يغطي أعلى المشهد الفارغ، فيظهر النص بعد آخر محتواه بمسافة قصيرة */
    const pv = prevSection();
    if (pv) {
      pv.style.marginBottom = '0px';
      const textStart = G.textTop + 0.5 * FLOAT_CFG.headEnter * G.len;
      const pullIdeal = Math.max(0, textStart - FLOAT_CFG.prevGap * G.H);
      const pullCap = G.H * FLOAT_CFG.maxPullIntoPrev[m ? 'mobile' : 'desktop'];
      G.pull = Math.min(pullIdeal, pullCap);
      pv.style.marginBottom = G.pull > 0 ? `-${Math.round(G.pull)}px` : '0px';
    }
  };

  /* ---------------- إضاءة الكلمات: دالة في p ---------------- */
  const STEPS = isTouch ? 40 : 200;
  const lit = words.map(() => -1);
  const paintWords = (p) => {
    const R = FLOAT_CFG.reveal;
    const n = words.length;
    const x = clamp01((p - R.from) / (R.to - R.from)) * (n - 1 + R.soft);
    words.forEach((w, i) => {
      const t = clamp01((x - i) / R.soft);
      const q = Math.round(t * STEPS);
      if (q === lit[i]) return;
      lit[i] = q;
      const e = t * t * (3 - 2 * t);
      const hot = Math.sin(Math.PI * Math.pow(t, 0.8));
      w.style.opacity = (R.min + (1 - R.min) * e).toFixed(3);
      w.style.setProperty('--e', e.toFixed(3));
      w.style.setProperty('--hot', hot.toFixed(3));
    });
  };

  /* ---------------- الرسم: دالة نقية في p ---------------- */
  const pctEls = $$('[data-pct]', root);
  const rings = $$('[data-ring]', root);
  const sparks = $$('[data-spark]', root);
  let lastPct = -1;

  const render = (p) => {
    G.rec.forEach((r) => {
      if (r.hidden) return;
      const y = r.base(p);
      const prog = clamp01((p - r.start) / r.dur);
      const rot = r.c.rot * (1 - 0.6 * prog);
      r.el.style.transform = `translate3d(-50%, ${y.toFixed(2)}px, 0) rotate(${rot.toFixed(3)}deg)`;
    });

    /* النص: ينزلق إلى مكانه، يثبت، ثم بعد عبور آخر شكل يتسارع حتى سرعة السكرول */
    const L0 = FLOAT_CFG.headEnter * G.len;
    const sA = clamp01(p / FLOAT_CFG.headEnter);
    const yA = 0.5 * L0 - L0 * (sA - (sA * sA) / 2);
    const rp = 1 - G.T;
    const d = Math.max(0, p - G.T);
    const yC = (-0.5 * G.len * d * d) / rp;
    head.style.transform = `translate3d(0, ${(yA + yC).toFixed(2)}px, 0)`;

    /* الرشّات تخفت أثناء صعود النص حتى لا تظهر حافة القسم التالي فوقها */
    const f = clamp01((p - G.T) / (1 - G.T) / 0.8);
    stage.style.setProperty('--sp', (1 - f * f * (3 - 2 * f)).toFixed(3));

    paintWords(p);

    const v = FLOAT_CFG.pct.from + (FLOAT_CFG.pct.to - FLOAT_CFG.pct.from) * p;
    const rv = Math.round(v);
    if (rv !== lastPct) {
      lastPct = rv;
      pctEls.forEach((e) => {
        e.textContent = String(e.dataset.pct === 's' ? Math.round(87 + (v - FLOAT_CFG.pct.from) * 0.45) : rv);
      });
    }
    rings.forEach((e) => (e.style.strokeDashoffset = String(1 - v / 100)));
    sparks.forEach((e) => (e.style.strokeDashoffset = String(0.35 * (1 - p))));
  };

  items.forEach((el) => el.style.setProperty('--s', String(FLOAT_CFG.items[el.dataset.upItem].s)));
  measure();
  const proxy = { p: 0 };
  render(0);

  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: root,
      start: 'top top',
      end: () => `+=${G.len}`,
      scrub: isTouch ? true : FLOAT_CFG.scrub,
      pin: !sticky,
      anticipatePin: sticky ? 0 : 1,
      refreshPriority: 1,
      onRefreshInit: measure,
      onRefresh: () => render(proxy.p),
      /* ضمان الوصول للحالة النهائية/الابتدائية بالضبط عند مغادرة النطاق مهما كان تتبع الـscrub */
      onLeave: () => {
        proxy.p = 1;
        render(1);
      },
      onLeaveBack: () => {
        proxy.p = 0;
        render(0);
      },
    },
  });
  tl.to(proxy, { p: 1, duration: 1, onUpdate: () => render(proxy.p) }, 0);

  /* خطافات اختبار */
  root.__upSeek = (p) => {
    proxy.p = p;
    render(p);
    return G.rec.map((r) => (r.hidden ? null : { id: r.el.dataset.upItem, y: r.el.getBoundingClientRect().top }));
  };
  root.__upDbg = () => ({
    H: G.H,
    pad: G.pad,
    len: G.len,
    T: G.T,
    margin: G.margin,
    pull: G.pull,
    textTop: G.textTop,
    textH: G.textH,
    items: G.rec.filter((r) => !r.hidden).map((r) => ({ id: r.el.dataset.upItem, start: r.start, dur: r.dur, h: r.h, w: r.el.offsetWidth, passAt: r.passAt })),
  });

  /* لا يعمل أي فيديو خارج الشاشة: يوفر المعالج والبطارية ويمنع التقطيع أثناء السكرول */
  const fvids = [...root.querySelectorAll('video')];
  let fio = null;
  if (fvids.length && !reduced) {
    fio = new IntersectionObserver((es) => es.forEach((e) => {
      const v = e.target;
      if (e.isIntersecting) v.play?.().catch?.(() => {}); else v.pause?.();
    }), { rootMargin: '160px 0px' });
    fvids.forEach((v) => { v.pause?.(); fio.observe(v); });
  }
  cleanups.push(() => {
    fio?.disconnect();
    probe.remove();
    if (sticky) {
      root.style.height = '';
      root.style.overflow = '';
      stage.style.position = '';
      stage.style.top = '';
    }
    delete root.__upSeek;
    delete root.__upDbg;
    const nx = nextSection();
    if (nx) nx.style.marginTop = '';
    const pv = prevSection();
    if (pv) pv.style.marginBottom = '';
    stage.style.removeProperty('--sp');
    [...items, head].forEach((e) => (e.style.transform = ''));
    words.forEach((w) => (w.style.cssText = ''));
    root.classList.remove('up--ready');
  });
}
