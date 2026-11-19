import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/* خريطة بلاطات خفيفة (بدون مكتبات): تحليق من الجزيرة العربية إلى موقع الوكالة في حائل */
const TILE = 256;
const LEVELS = [3, 5, 7, 9, 11, 13, 15, 16, 17];
const Z_MIN = 11;
const Z_MAX = 18;

const project = (lat, lon) => {
  const s = Math.sin((lat * Math.PI) / 180);
  return { x: (lon + 180) / 360, y: 0.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI) };
};

export function initHailMap(root, { reduced, isTouch, cleanups }) {
  const cv = root.querySelector('[data-hmap-cv]');
  const pinEl = root.querySelector('[data-hmap-pin]');
  const zEl = root.querySelector('[data-hmap-z]');
  const ctx = cv.getContext('2d');
  const lat = parseFloat(root.dataset.lat);
  const lon = parseFloat(root.dataset.lon);
  const c = project(lat, lon);

  const FINAL_Z = 16;
  const state = { z: reduced ? FINAL_Z : 5.2, px: 0, py: 0 };
  let w = 0;
  let h = 0;
  let dpr = 1;
  let dirty = true;
  let landed = false;
  let tween = null;
  const cache = new Map();

  const getTile = (z, x, y) => {
    const n = 2 ** z;
    if (y < 0 || y >= n) return null;
    x = ((x % n) + n) % n;
    const key = `${z}/${x}/${y}`;
    let t = cache.get(key);
    if (!t) {
      const img = new Image();
      img.decoding = 'async';
      t = { img, ok: false };
      img.onload = () => {
        t.ok = true;
        dirty = true;
      };
      img.src = `https://tile.openstreetmap.org/${key}.png`;
      cache.set(key, t);
      if (cache.size > 500) cache.delete(cache.keys().next().value);
    }
    return t;
  };

  const drawTile = (z, x, y, dx, dy, size) => {
    const t = getTile(z, x, y);
    if (t && t.ok) {
      ctx.drawImage(t.img, dx, dy, size + 0.6, size + 0.6);
      return;
    }
    for (let d = 1; d <= 6 && z - d >= 0; d++) {
      const f = 2 ** d;
      const pt = cache.get(`${z - d}/${Math.floor(x / f)}/${Math.floor(y / f)}`);
      if (pt && pt.ok) {
        const sub = TILE / f;
        ctx.drawImage(pt.img, (x - Math.floor(x / f) * f) * sub, (y - Math.floor(y / f) * f) * sub, sub, sub, dx, dy, size + 0.6, size + 0.6);
        return;
      }
    }
  };

  const draw = () => {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = '#e8e4da';
    ctx.fillRect(0, 0, w, h);
    let zi = LEVELS[0];
    for (const l of LEVELS) if (l <= state.z + 0.001) zi = l;
    const scale = 2 ** (state.z - zi);
    const size = TILE * scale;
    const world = TILE * 2 ** zi;
    const left = c.x * world - state.px / scale - w / 2 / scale;
    const top = c.y * world - state.py / scale - h / 2 / scale;
    const x0 = Math.floor(left / TILE);
    const x1 = Math.floor((left + w / scale) / TILE);
    const y0 = Math.floor(top / TILE);
    const y1 = Math.floor((top + h / scale) / TILE);
    for (let ty = y0; ty <= y1; ty++) for (let tx = x0; tx <= x1; tx++) drawTile(zi, tx, ty, (tx * TILE - left) * scale, (ty * TILE - top) * scale, size);
    pinEl.style.transform = `translate3d(${w / 2 + state.px}px, ${h / 2 + state.py}px, 0)`;
    if (zEl) zEl.textContent = state.z.toFixed(1).padStart(4, '0');
  };

  const resize = () => {
    const r = (cv.parentElement || root).getBoundingClientRect();
    dpr = Math.min(2, window.devicePixelRatio || 1);
    w = Math.max(1, Math.round(r.width));
    h = Math.max(1, Math.round(r.height));
    cv.width = Math.round(w * dpr);
    cv.height = Math.round(h * dpr);
    dirty = true;
  };
  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(cv.parentElement || root);

  const tick = () => {
    if (dirty) {
      dirty = false;
      draw();
    }
  };
  gsap.ticker.add(tick);

  const land = () => {
    if (landed) return;
    landed = true;
    root.classList.add('is-landed');
  };

  const fly = () => {
    tween?.kill();
    landed = false;
    root.classList.remove('is-landed');
    state.z = 5.2;
    state.px = -150;
    state.py = 90;
    dirty = true;
    tween = gsap.to(state, {
      z: FINAL_Z,
      px: 0,
      py: 0,
      duration: 5,
      ease: 'power3.inOut',
      onUpdate: () => {
        dirty = true;
        if (state.z > FINAL_Z - 0.6) land();
      },
      onComplete: land,
    });
  };

  const zoomTo = (target) => {
    const z1 = Math.min(Z_MAX, Math.max(Z_MIN, target));
    tween?.kill();
    land();
    let last = state.z;
    tween = gsap.to(state, {
      z: z1,
      duration: 0.9,
      ease: 'power3.out',
      onUpdate: () => {
        const k = 2 ** (state.z - last);
        state.px *= k;
        state.py *= k;
        last = state.z;
        dirty = true;
      },
    });
  };
  const recenter = () => {
    tween?.kill();
    tween = gsap.to(state, { px: 0, py: 0, z: FINAL_Z, duration: 1.1, ease: 'power3.inOut', onUpdate: () => (dirty = true) });
  };

  root.querySelector('[data-hmap-in]')?.addEventListener('click', () => zoomTo(Math.round(state.z) + 1));
  root.querySelector('[data-hmap-out]')?.addEventListener('click', () => zoomTo(Math.round(state.z) - 1));
  root.querySelector('[data-hmap-home]')?.addEventListener('click', recenter);
  root.querySelector('[data-hmap-replay]')?.addEventListener('click', () => (reduced ? recenter() : fly()));

  /* سحب لتحريك الخريطة (غير اللمس) */
  let drag = null;
  const stage = root.querySelector('[data-hmap-stage]');
  if (!isTouch && stage) {
    stage.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      tween?.kill();
      land();
      drag = { x: e.clientX, y: e.clientY };
      stage.setPointerCapture(e.pointerId);
      root.classList.add('is-drag');
    });
    stage.addEventListener('pointermove', (e) => {
      if (!drag) return;
      state.px += e.clientX - drag.x;
      state.py += e.clientY - drag.y;
      drag = { x: e.clientX, y: e.clientY };
      dirty = true;
    });
    const end = () => {
      drag = null;
      root.classList.remove('is-drag');
    };
    stage.addEventListener('pointerup', end);
    stage.addEventListener('pointercancel', end);
  }

  if (reduced) land();
  else
    ScrollTrigger.create({
      trigger: root,
      start: 'top 70%',
      once: true,
      onEnter: fly,
    });

  cleanups.push(() => {
    tween?.kill();
    gsap.ticker.remove(tick);
    ro.disconnect();
  });
}
