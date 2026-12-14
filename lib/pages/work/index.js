// صفحة أعمالنا — فكرتها: «كل عمل محطة في مسار علامة».
// الأقسام: هيرو بسيط · أعمال بأعمدة متدرجة (بطاقة لكل عمل بخلفية من ألوانه) · كيف يولد العمل · الشركاء.
// المحتوى كله يأتي من ./data.js (أضف عملا هناك فيظهر هنا تلقائيا).

import { works, workCats } from './data.js';
import { viewerMarkup } from '../shared/viewer.js';
import { arrow } from '../shared/icons.js';
import { brandGroup } from '../shared/brands.js';
import { footer } from '../shared/footer.js';

const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const playIco = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l11-6.5a1 1 0 0 0 0-1.72l-11-6.5A1 1 0 0 0 8 5.5Z"/></svg>';
const card = (w, i) => `
      <article class="wk-c${w.wide ? ' wk-c--wide' : ''}" data-wp-item data-cat="${esc(w.cat)}" data-client="${esc(w.client)}" style="--tone:${w.tone};--fr:${w.frame}">
        <button type="button" class="wk-c__b" data-wp-open data-i="${i}" data-cursor="hover" aria-label="${esc(w.title)}">
          <span class="wk-c__m ${w.kind === 'video' ? 'is-cover' : ''}">
            ${w.kind === 'video'
              ? `<video class="wk-c__v" src="${w.src}" poster="${w.poster}" muted loop playsinline preload="none" aria-hidden="true"></video>`
              : `<img class="wk-c__v" src="${(w.pages[0] && w.pages[0].src) || w.image || w.cover}" alt="${esc(w.title)}" loading="lazy" decoding="async" draggable="false">`}
            <span class="wk-c__tag">${w.kind === 'video' ? `<i>${playIco}</i>فيديو` : w.pages.length > 1 ? `${w.pages.length} صفحة` : ''}</span>
            <span class="wk-c__view" aria-hidden="true"><b>عرض العمل</b>${arrow}</span>
          </span>
          <span class="wk-c__cap"><b>${esc(w.title)}</b><small>${esc([w.client, w.cat].filter(Boolean).join(' · '))}</small></span>
        </button>
      </article>`;

const pick = (slug) => works.find((w) => w.slug === slug) || works[0];
// كبسولة وسائط داخل العنوان: فيديو يعمل أو غلاف عمل حقيقي
const cap = (w, t, i) => `<span class="wk-cap" style="--i:${i};--tone:${w.tone}" aria-hidden="true">${
  t === 'v' && w.kind === 'video'
    ? `<video src="${w.src}" poster="${w.poster}" muted loop playsinline autoplay preload="metadata"></video>`
    : `<img src="${w.cover}" alt="" decoding="async">`}</span>`;

const steps = [
  ['نفهم قبل أن ننفذ', 'نبدأ بنشاطك وجمهورك وهدف علامتك، فلا تُبنى فكرة على افتراض.'],
  ['نصيغ الفكرة', 'نحول الفهم إلى فكرة ورسالة تشبه علامتك وتصل إلى جمهورها بوضوح.'],
  ['ننفذ بإتقان', 'تصميم وتصوير وتطوير بأيدي فريق واحد، وبجودة متسقة في كل تفصيل.'],
  ['نطلق ونقيس', 'نطلق في الوقت المناسب، ونقرأ الأرقام، ونطور ما يصنع أثرا أكبر.'],
];

export const work = () => `
<div class="page page--work" data-title="أعمالنا" data-wp>

  <section class="wk-hero">
    <h1 class="wk-title" aria-label="أعمال تتحدث قبل أن نتحدث.">
      <span class="wk-l" aria-hidden="true"><span class="wk-w" style="--i:0">أعمال</span>${cap(pick('reel-01'), 'v', 1)}<span class="wk-w" style="--i:2">تتحدث</span></span>
      <span class="wk-l" aria-hidden="true"><span class="wk-w" style="--i:3">قبل أن</span>${cap(pick('hours-video'), 'v', 4)}<span class="wk-w" style="--i:5">نتحدث<b class="wk-dot">.</b></span></span>
    </h1>
    <p class="wk-sub" data-fade>حملات وفيديوهات ومطبوعات وتصاميم، صنعناها لعلامات تعرف ماذا تريد.</p>
  </section>

  <div class="wk-bar" data-wk-bar>
    <div class="wk-tabs" role="tablist" aria-label="أنواع الأعمال" data-wk-tabs>
      <span class="wk-ind" data-wk-ind aria-hidden="true"></span>
      <button type="button" role="tab" class="wk-t is-on" data-f="all" aria-selected="true">الكل</button>
      ${workCats.map((c) => `<button type="button" role="tab" class="wk-t" data-f="${esc(c)}" aria-selected="false">${esc(c)}</button>`).join('')}
    </div>
  </div>

  <section class="wk-list">
    <div class="wk-cols" data-wp-grid>${works.map(card).join('')}
    </div>
  </section>

  <section class="wk-how">
    <div class="wk-how__in">
      <h2 class="wk-how__t">كيف نصنع كل عمل</h2>
      <ol class="wk-how__l">
        ${steps.map((st, i) => `<li><span>${i + 1}</span><h3>${st[0]}</h3><p>${st[1]}</p></li>`).join('')}
      </ol>
    </div>
  </section>

  <section class="wp-clients">
    <header class="ab-head wrap">
      <h2 class="ab-h2" data-split>شركاء المسار<em class="ct-dot">.</em></h2>
      <p class="ab-lede ab-lede--c" data-fade>علامات تجارية اختارت أن تبدأ مسارها معنا.</p>
    </header>
    <div class="marquee marquee--cards" data-marquee data-drag data-idle="20" data-speed="46">
      <div class="marquee__track">${brandGroup()}${brandGroup()}</div>
    </div>
  </section>

  ${viewerMarkup()}

  ${footer}
</div>`;
