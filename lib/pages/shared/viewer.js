// عارض الأعمال الموحد (الرئيسية + صفحة أعمالنا): فيديو / صورة / ملف متعدد الصفحات + تفاصيل العمل.
import { arrow } from './icons.js';

const xIco = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';
const chev = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;

export const viewerMarkup = () => `
  <div class="wv" data-wv hidden role="dialog" aria-modal="true" aria-label="عرض العمل">
    <div class="wv__bg" data-wv-close></div>
    <div class="wv__box">
      <button type="button" class="wv__x" data-wv-close aria-label="إغلاق">${xIco}</button>
      <div class="wv__stage" data-wv-stage>
        <div class="wv__media" data-wv-media></div>
        <button type="button" class="wv__pn wv__pn--p" data-wv-pprev aria-label="الصفحة السابقة">${chev('m9 6 6 6-6 6')}</button>
        <button type="button" class="wv__pn wv__pn--n" data-wv-pnext aria-label="الصفحة التالية">${chev('m15 6-6 6 6 6')}</button>
        <span class="wv__pc" data-wv-pc></span>
        <div class="wv__thumbs" data-wv-thumbs></div>
      </div>
      <aside class="wv__side">
        <span class="wv__prog" aria-hidden="true"><i data-wv-prog></i></span>
        <div class="wv__info">
          <div class="wv__top"><small class="wv__cat" data-wv-cat></small><span class="wv__c" data-wv-count></span></div>
          <h3 class="wv__t" data-wv-title></h3>
          <p class="wv__d" data-wv-desc></p>
          <dl class="wv__dl" data-wv-dl></dl>
          <div class="wv__sv" data-wv-sv></div>
          <a class="wv__visit" data-wv-visit href="#" target="_blank" rel="noopener" hidden><span>زيارة العمل</span>${arrow}</a>
        </div>
        <div class="wv__nav">
          <button type="button" class="wv__n" data-wv-prev aria-label="العمل السابق">
            <img data-wv-pimg alt="" width="44" height="52" decoding="async"><span class="wv__nt"><small>السابق</small><b data-wv-pt></b></span>
          </button>
          <button type="button" class="wv__n" data-wv-next aria-label="العمل التالي">
            <img data-wv-nimg alt="" width="44" height="52" decoding="async"><span class="wv__nt"><small>التالي</small><b data-wv-nt></b></span>
          </button>
        </div>
      </aside>
    </div>
  </div>`;
