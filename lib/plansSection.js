// باقات مسار: فتح/إغلاق التفاصيل، وعلى الموبايل سحب أفقي مع تركيز على الباقة التي في المنتصف.

export function initPlans(root, { reduced, cleanups } = {}) {
  if (!root) return;
  const rail = root.querySelector('[data-pk-rail]');
  const cards = [...root.querySelectorAll('[data-pk-card]')];
  const dots = [...root.querySelectorAll('[data-pk-dots] i')];
  const mq = window.matchMedia('(max-width: 1180px)');

  const setOpen = (card, on) => {
    card.classList.toggle('is-open', on);
    const b = card.querySelector('.pk__more');
    b.setAttribute('aria-expanded', on ? 'true' : 'false');
    const t = b.querySelector('.pk__more-t');
    t.textContent = on ? t.dataset.openT : t.dataset.closeT;
  };
  cards.forEach((c) => {
    c.querySelector('.pk__more').addEventListener('click', () => {
      const on = !c.classList.contains('is-open');
      cards.forEach((o) => setOpen(o, o === c ? on : false));
      if (on && mq.matches) centerOn(c, true);
    });
  });

  const centerOn = (card, smooth) => {
    const r = rail.getBoundingClientRect(), c = card.getBoundingClientRect();
    rail.scrollTo({ left: rail.scrollLeft + (c.left + c.width / 2 - (r.left + r.width / 2)), behavior: smooth && !reduced ? 'smooth' : 'auto' });
  };

  let raf = 0;
  const mark = () => {
    raf = 0;
    const r = rail.getBoundingClientRect(), mid = r.left + r.width / 2;
    let best = 0, bd = Infinity;
    cards.forEach((c, i) => {
      const b = c.getBoundingClientRect(), d = Math.abs(b.left + b.width / 2 - mid);
      if (d < bd) { bd = d; best = i; }
    });
    cards.forEach((c, i) => c.classList.toggle('is-center', i === best));
    dots.forEach((d, i) => d.classList.toggle('is-on', i === best));
  };
  const onScroll = () => { if (!raf) raf = requestAnimationFrame(mark); };
  rail.addEventListener('scroll', onScroll, { passive: true });
  dots.forEach((d, i) => d.addEventListener('click', () => centerOn(cards[i], true)));

  const place = () => { if (mq.matches) centerOn(cards[1] || cards[0], false); mark(); };
  requestAnimationFrame(() => requestAnimationFrame(place));
  mq.addEventListener('change', place);
  window.addEventListener('resize', onScroll);
  cleanups?.push(() => { rail.removeEventListener('scroll', onScroll); mq.removeEventListener('change', place); window.removeEventListener('resize', onScroll); cancelAnimationFrame(raf); });
}
