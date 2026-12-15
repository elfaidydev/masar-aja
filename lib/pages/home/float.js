// قسم الجملة المضيئة والعناصر الطافية — الصور الطافية من أعمالنا الحقيقية (lib/pages/work/data.js).

import { works } from '../work/data.js';

const wk = (slug) => works.find((w) => w.slug === slug) || works[0];

const playIco = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l11-6.5a1 1 0 0 0 0-1.72l-11-6.5A1 1 0 0 0 8 5.5Z"/></svg>';

// عنصر طافي من عمل حقيقي: فيديو صامت (مقطع المعاينة الخفيف) أو صورة العمل (غلاف الـPDF/الصورة)
const upWork = (key, slug, m = '1', page = 0, custom = null) => {
  const w = wk(slug);
  const vid = w.kind === 'video';
  const pg = !vid && w.pages && w.pages[page];
  const pr = pg ? pg.h / pg.w : 0;
  const [fw, fh] = pg ? (pr > 1.25 ? [4, 5] : pr < 0.67 ? [4, 3] : [1, 1]) : String(w.frame || '4/5').split('/').map(Number);
  const wide = fw / fh;                       // عرض نسبي: العمودي أضيق والأفقي أعرض
  const wd = (wide > 1.2 ? 13.5 : wide < 0.9 ? 9.4 : 10.6).toFixed(1);
  const cu = custom || null;
  const media = cu
    ? `<img src="${cu.img}" alt="" width="1100" height="940" loading="eager" decoding="async" />`
    : vid
    ? `<video src="${w.src}" poster="${w.poster}" muted loop playsinline autoplay preload="metadata" aria-hidden="true"></video>`
    : `<img src="${(pg && pg.src) || w.image || w.cover}" alt="" width="360" height="360" loading="eager" decoding="async" />`;
  return `
    <figure class="uf uf--photo uf--work${vid || cu ? ' is-cover' : ''}" data-up-item="${key}" data-m="${m}" aria-hidden="true" style="--w:${cu ? cu.w : wd};--fr:${cu ? cu.fr : `${fw} / ${fh}`};background:${cu ? '#fff' : w.tone}">
      ${media}
      ${vid ? `<span class="uf__badge">${playIco}</span>` : ''}
    </figure>`;
};

const upSpray = (cls, kind) => `
      <svg class="up__spray ${cls}" viewBox="0 0 1024 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <image href="/assets/spray/spray-${kind}.webp" x="-60" y="-60" width="1144" height="760" preserveAspectRatio="none" decoding="async"/>
      </svg>`;



/* الجملة: [الكلمة، النمط، الميل بالدرجات] — صغيرة / كبيرة / على خلفية ملونة */
const upSeq = [
  ['نفهم', 'n', 0],
  ['رؤيتك،', 'n', 0],
  ['ونرسم', 'n', 0],
  ['مسار', 'n', 0],
  ['علامتك', 'n', 0],
  ['بالاستراتيجية', 'n', 0],
  ['والإبداع،', 'hl', -1.5],
  ['لنصنع', 'n', 0],
  ['حضورا', 'n', 0],
  ['قويا', 'n', 0],
  ['وأثرا يبقى.', 'hl', 1.5],
];

const upText = upSeq.map((w) => w[0]).join(' ');

const upWords = upSeq
  .map(([w, c, r]) => `<span class="up__w w-${c.split(' ').join(' w-')}" style="--r:${r}deg">${w}</span>`)
  .join('');

export const homeUp = `
  <section class="up" data-up>
    <div class="up__stage" data-up-stage>
      ${upSpray('up__spray--a', 'a')}
      ${upSpray('up__spray--b', 'b')}
      <h2 class="up__head" data-up-head aria-label="${upText}">
        <span class="up__text" aria-hidden="true">${upWords}</span>
      </h2>
      <div class="up__floats">
        ${upWork('cardA', 'reel-01')}
        ${upWork('photo2', 'bash-sold-out')}
        ${upWork('gauge', 'hours-cubes', '1', 0, { img: '/assets/works/hours-cubes/float.webp', w: 14.5, fr: '1100 / 940' })}
        ${upWork('cardB', 'hours-video')}
        ${upWork('photo1', 'flower-card')}
        ${upWork('cardC', 'bash-sold-out', '1', 3)}
        ${upWork('photo3', 'bash-post-sizes', '0')}
        ${upWork('cardD', 'brand-reel-02')}
        ${upWork('stat', 'flower-card', '1', 1, { img: '/assets/works/flower-card/p02.webp', w: 10.6, fr: '1800 / 1584' })}
      </div>
    </div>
  </section>`;
