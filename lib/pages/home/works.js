// أعمالنا في الرئيسية: شريط حي متحرك باستمرار (صور وفيديو تعمل فعليا داخل البطاقات)، كل بطاقة بحجم ونسبة مختلفة
// وبإزاحة متبادلة، ويتسارع مع حركة السكرول ويقف عند المرور عليه. الضغط على العمل يفتحه كبيرا.
// يتحمل أي عدد من الأعمال: كلما زادت طال الشريط. لإضافة عمل جديد أضف سطرا واحدا في lib/pages/work/data.js (وعلّمه home:true ليظهر هنا).
// الأعمال كلها تأتي من lib/pages/work/data.js — الملفات تُجهّز بـ scripts/optimize-works.py ثم scripts/build-manifest.py.

import { arrow } from '../shared/icons.js';

import { works as allWorks } from '../work/data.js';
import { viewerMarkup } from '../shared/viewer.js';

// الأعمال المعروضة في الرئيسية: ثلاثة فيديوهات بتكوين سينمائي غير متناسق + زر لكل الأعمال.
// لتغيير الفيديوهات غيّر الـslugs أدناه (الترتيب من اليمين لليسار: جانب · منتصف أكبر · جانب).
const cineSlugs = ['reel-01', 'hours-video', 'brand-reel-02'];

const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const playIco = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l11-6.5a1 1 0 0 0 0-1.72l-11-6.5A1 1 0 0 0 8 5.5Z"/></svg>`;

const spark = '<svg viewBox="0 0 24 24"><path d="M12 0C12.9 7.2 16.8 11.1 24 12 16.8 12.9 12.9 16.8 12 24 11.1 16.8 7.2 12.9 0 12 7.2 11.1 11.1 7.2 12 0Z" fill="currentColor"/></svg>';

const dur = (w) => { const d = Math.round((w.video && w.video.duration) || 0); return d ? `${Math.floor(d / 60)}:${String(d % 60).padStart(2, '0')}` : ''; };

const cine = (slug, k) => {
  const w = allWorks.find((x) => x.slug === slug) || allWorks[0];
  const gi = allWorks.indexOf(w);
  return `
      <figure class="wg__f wg__f--${k}">
        <button type="button" class="wg__b" data-wg-open data-wi="${gi}" data-cursor="hover" aria-label="${esc(w.title)}">
          <span class="wg__m">
            <video class="wg__v" src="${w.src}" poster="${w.poster}" muted loop playsinline preload="none" aria-hidden="true"></video>
            <span class="wg__chip">${playIco}${dur(w)}</span>
          </span>
          <span class="wg__t"><b>${esc(w.title)}</b><small>${esc([w.client, w.cat].filter(Boolean).join(' · '))}</small><i class="wg__go" aria-hidden="true">${arrow}</i></span>
        </button>
      </figure>`;
};

export const homeWorks = `
  <section class="wg" data-wg>
    <div class="wg__head">
      <div class="wg__ttl">
        <h2 class="wg__title">أعمال صنعت أثراً</h2>
        <p class="wg__lede">نختار من مشاريعنا ما يعبر عن أسلوبنا وطريقة عملنا.</p>
      </div>
      <a href="/work" data-link class="wg__all" data-cursor="hover" data-magnetic><span>شاهد كل أعمالنا</span>${arrow}</a>
    </div>
    <div class="wg__cine">
      <svg class="wg__path" viewBox="0 0 1000 600" preserveAspectRatio="none" aria-hidden="true"><path d="M110 250 C 260 120, 330 470, 500 470 S 740 120, 890 250"/></svg>
      <span class="wg__sh wg__sh--a" aria-hidden="true">${spark}</span><span class="wg__sh wg__sh--b" aria-hidden="true">${spark}</span><span class="wg__sh wg__sh--c" aria-hidden="true">${spark}</span>${cineSlugs.map(cine).join('')}
    </div>
    ${viewerMarkup()}
  </section>`;
