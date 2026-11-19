// قسم الجملة المضيئة والعناصر الطافية.

import { LOGO_ON_DARK } from '../../brand.js';

const upIco = {
  spark: `<svg viewBox="0 0 24 24" fill="none"><path d="m12 3 1.9 5.6L19.5 10.5l-5.6 1.9L12 18l-1.9-5.6L4.5 10.5l5.6-1.9Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>`,
  target: `<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="8" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="12" r="3.4" stroke="currentColor" stroke-width="1.6"/></svg>`,
  layers: `<svg viewBox="0 0 24 24" fill="none"><path d="m12 4 8 4.2-8 4.2-8-4.2Z M4 12.2l8 4.2 8-4.2 M4 16.2l8 4.2 8-4.2" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/></svg>`,
  chart: `<svg viewBox="0 0 24 24" fill="none"><path d="M5 19V9m7 10V5m7 14v-7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  star: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="m12 3.5 2.5 5.3 5.8.8-4.2 4.1 1 5.8L12 16.7 6.9 19.5l1-5.8L3.7 9.6l5.8-.8Z"/></svg>`,
  route: `<svg viewBox="0 0 24 24" fill="none"><path d="M4 18c4 0 4-10 8-10s4 10 8 10" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><circle cx="4" cy="18" r="1.7" fill="currentColor"/><circle cx="12" cy="8" r="1.7" fill="currentColor"/><circle cx="20" cy="18" r="1.7" fill="currentColor"/></svg>`,
};

const upCard = (key, ico, title, desc, m = '1') => `
    <article class="uf uf--card" data-up-item="${key}" data-m="${m}" aria-hidden="true">
      <span class="uf__ico">${upIco[ico]}</span>
      <h3 class="uf__t">${title}</h3>
      <p class="uf__d">${desc}</p>
    </article>`;

const upPhoto = (key, src, pos, ico, m = '1') => `
    <figure class="uf uf--photo" data-up-item="${key}" data-m="${m}" aria-hidden="true">
      <img src="${src}" alt="" width="240" height="240" loading="eager" decoding="async" style="object-position:${pos}" />
      <span class="uf__badge">${upIco[ico]}</span>
    </figure>`;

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
        ${upCard('cardA', 'spark', 'نفهم علامتك', 'نبدأ برؤيتك، ونفهم جمهورك، ونكتشف ما يميزك.')}
        <article class="uf uf--gauge" data-up-item="gauge" data-m="1" aria-hidden="true">
          <svg class="uf__ring" viewBox="0 0 48 48"><circle cx="24" cy="24" r="20" class="uf__ring-bg"/><circle cx="24" cy="24" r="20" class="uf__ring-fg" data-ring pathLength="1" style="stroke-dasharray:1;stroke-dashoffset:.19"/></svg>
          <span class="uf__cap">وضوح الرؤية</span>
        </article>
        ${upCard('cardB', 'target', 'نرسم المسار', 'استراتيجية واضحة تربط أهداف علامتك بخطوات مدروسة.')}
        <div class="uf uf--icon" data-up-item="icon" data-m="1" aria-hidden="true">
          <img class="uf__brand-logo" src="${LOGO_ON_DARK}" alt="" width="132" height="36" loading="lazy" decoding="async" />
        </div>
        ${upCard('cardC', 'layers', 'نبني الحضور', 'هوية ومحتوى وحملات تعبر عن علامتك بصوت متسق.')}
        ${upPhoto('photo1', '/assets/hero/hero-1.webp', '22% 48%', 'spark')}
        ${upCard('cardD', 'chart', 'نصنع الأثر', 'نحول الأفكار إلى تنفيذ، ونقيس النتائج لنطور الخطوة القادمة.')}
        ${upPhoto('photo2', '/assets/hero/hero-2.webp', '62% 40%', 'layers')}
        <article class="uf uf--stat" data-up-item="stat" data-m="1" aria-hidden="true">
          <span class="uf__ico">${upIco.route}</span>
          <svg class="uf__spark" viewBox="0 0 120 44" fill="none"><path data-spark pathLength="1" style="stroke-dasharray:1;stroke-dashoffset:.35" d="M4 34 C26 34 30 10 60 10 S94 34 116 10" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><circle cx="4" cy="34" r="3.6" fill="currentColor"/><circle cx="60" cy="10" r="3.6" fill="currentColor"/><circle cx="116" cy="10" r="3.6" fill="currentColor"/></svg>
          <span class="uf__steps"><b>فهم</b><i>›</i><b>استراتيجية</b><i>›</i><b>تنفيذ</b></span>
          <span class="uf__cap uf__cap--tag">نرسم مسارك… ونصنع أثرك.</span>
        </article>
        ${upPhoto('photo3', '/assets/hero/hero-3.webp', '50% 36%', 'target', '0')}
      </div>
    </div>
  </section>`;
