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

const upSpray = (cls, id, seed, color, d) => `
      <svg class="up__spray ${cls}" viewBox="0 0 1024 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs><filter id="${id}" filterUnits="userSpaceOnUse" x="-60" y="-60" width="1144" height="760" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="13" result="b"/><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="${seed}" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1 0 0 0 0" result="na"/><feComposite in="b" in2="na" operator="arithmetic" k1="0" k2="1.5" k3="1.7" k4="-1.2" result="m"/><feComponentTransfer in="m" result="t"><feFuncA type="discrete" tableValues="0 1"/></feComponentTransfer><feFlood flood-color="${color}"/><feComposite in2="t" operator="in"/></filter></defs>
        <path filter="url(#${id})" fill="#000" d="${d}"/>
      </svg>`;

const upSprayA = 'M469 0 L286 0 L291 46 L301 67 L301 80 L297 89 L288 93 L278 88 L255 88 L221 97 L196 118 L188 134 L188 149 L180 174 L181 207 L185 219 L185 241 L198 300 L207 326 L204 345 L196 354 L180 341 L157 282 L142 264 L135 250 L91 212 L37 195 L17 199 L0 209 L0 388 L11 395 L21 421 L31 470 L32 490 L37 505 L38 551 L41 554 L64 559 L100 559 L116 556 L122 550 L123 531 L109 449 L94 386 L90 348 L102 361 L152 451 L179 473 L192 478 L230 477 L245 469 L260 455 L277 427 L286 399 L285 298 L274 249 L276 217 L283 209 L290 209 L305 219 L324 226 L353 230 L375 216 L387 195 L393 168 L390 99 L383 79 L380 50 L382 34 L392 20 L449 14 L465 6Z';

const upSprayB = 'M1005 419 L986 388 L971 376 L945 373 L930 377 L912 386 L885 406 L862 429 L812 490 L780 549 L770 562 L762 563 L758 559 L748 528 L728 499 L714 491 L688 487 L661 501 L629 540 L609 570 L596 602 L577 631 L570 634 L561 632 L504 593 L479 592 L465 600 L452 615 L447 625 L447 639 L669 639 L672 629 L678 624 L689 630 L691 639 L825 639 L850 601 L866 557 L896 520 L907 511 L913 511 L916 515 L916 538 L906 583 L907 607 L902 624 L902 639 L1023 639 L1023 567 L1009 568 L1005 562 L1012 485 L1012 445Z';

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
      ${upSpray('up__spray--a', 'upSprayA', 21, '#a9e6e2', upSprayA)}
      ${upSpray('up__spray--b', 'upSprayB', 27, '#18ada9', upSprayB)}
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
