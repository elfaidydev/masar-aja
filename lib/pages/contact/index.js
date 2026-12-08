// صفحة تواصل معنا.

import { DIR_URL, MAP_URL, WA_URL, ctIco } from './data.js';
import { services } from '../services/data.js';
import { plans, sar } from '../home/plans.js';
import { arrow } from '../shared/icons.js';
import { brandLogoImg } from '../../brand.js';
import { footer } from '../shared/footer.js';

export const contact = () => `
<div class="page page--contact" data-title="ابدأ مشروعك">
  <section class="ct-hero wrap">
    <h1 class="ct-hero__title" data-split>لنرسم مسار<br/>مشروعك معا<em class="ct-dot">.</em></h1>
    <p class="ct-hero__sub" data-fade>تواصل معنا مباشرة، أو املأ النموذج وشاركنا فكرة مشروعك.</p>
  </section>

  <section class="wrap ct-main">
    <form class="ct-form" data-ct-form novalidate>
      <fieldset class="ct-step">
        <legend><span class="ct-step__n">1</span>بياناتك</legend>
        <div class="ct-grid">
          <label class="ct-f"><input name="name" required placeholder=" " autocomplete="name" /><span>الاسم الكامل</span></label>
          <label class="ct-f"><input name="phone" type="tel" inputmode="tel" placeholder=" " autocomplete="tel" /><span>رقم الجوال</span></label>
          <label class="ct-f"><input name="email" type="email" placeholder=" " autocomplete="email" /><span>البريد الإلكتروني</span></label>
          <label class="ct-f"><input name="company" placeholder=" " autocomplete="organization" /><span>اسم الشركة أو العلامة</span></label>
        </div>
      </fieldset>

      <fieldset class="ct-step">
        <legend><span class="ct-step__n">2</span>ما الذي تحتاجه؟</legend>
        <div class="ct-pl" data-ct-pl role="radiogroup" aria-label="الباقة">
          <div class="ct-pl__hd"><b>باقات مسار</b><button type="button" class="ct-pl__x" data-ct-pl-clear hidden>إلغاء اختيار الباقة</button></div>
          <div class="ct-pl__row">
            ${plans.map((p) => `<label class="ct-pl__o ct-pl__o--${p.key}" data-cursor="hover"><input type="radio" name="plan" value="${p.key}" /><span class="ct-pl__n">${p.name}</span><span class="ct-pl__p"><b>${p.price}</b>${sar('sar')}<small>شهريا</small></span><i class="ct-pl__ck" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M3.5 8.4l3 3L12.5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></i></label>`).join('')}
          </div>
        </div>
        <div class="ct-sv" data-ct-sv>
          <button type="button" class="ct-sv__btn" data-ct-sv-btn aria-expanded="false" aria-controls="ct-sv-panel" data-cursor="hover">
            <i class="ct-sv__ico" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><rect x="13.5" y="13.5" width="7" height="7" rx="2"/></svg></i>
            <span class="ct-sv__t"><b>خدماتنا</b><em data-ct-sv-sum>اضغط واختر الخدمات التي تحتاجها</em></span>
            <i class="ct-sv__chev" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg></i>
          </button>
          <div class="ct-sv__panel" id="ct-sv-panel" data-ct-sv-panel>
            <div class="ct-sv__in">
              <div class="ct-opts">
                ${services.map((x) => `<label class="ct-opt" data-cursor="hover"><input type="checkbox" name="svc" value="${x.t}" /><i>${ctIco.check}</i><b>${x.t}</b></label>`).join('')}
              </div>
              <div class="ct-sv__foot"><button type="button" class="ct-sv__done" data-ct-sv-done>تم</button></div>
            </div>
          </div>
          <ul class="ct-sv__sel" data-ct-sv-sel aria-live="polite"></ul>
        </div>
      </fieldset>

      <fieldset class="ct-step">
        <legend><span class="ct-step__n">3</span>حدثنا عن مشروعك</legend>
        <label class="ct-f ct-f--area"><textarea name="msg" rows="5" required placeholder=" "></textarea><span>اكتب فكرتك وأهدافك وأي تفاصيل تهمك</span></label>
      </fieldset>

      <div class="ct-form__foot">
        <div class="ct-hp" aria-hidden="true"><label>الموقع الإلكتروني<input name="website" type="text" tabindex="-1" autocomplete="off" /></label></div>
        <button type="submit" class="ct-send" data-ct-send data-state="idle" data-cursor="hover"><span data-ct-label>أرسل رسالتك</span><i class="ct-send__i" data-ct-ico>${arrow}</i></button>
        <p class="ct-form__note" data-ct-note role="status" aria-live="polite"></p>
      </div>
    </form>

    <aside class="ct-side">
      <a class="ct-act ct-act--wa" href="${WA_URL}" target="_blank" rel="noopener" data-cursor="hover">
        <i class="ct-act__ico">${ctIco.wa}</i>
        <span class="ct-act__txt"><b>تواصل عبر واتساب</b><em dir="ltr">055 567 8737</em></span>
        <span class="ct-act__go" aria-hidden="true">${arrow}</span>
      </a>
      <a class="ct-act" href="tel:+966555678737" data-cursor="hover">
        <i class="ct-act__ico">${ctIco.phone}</i>
        <span class="ct-act__txt"><b>اتصال مباشر</b><em dir="ltr">055 567 8737</em></span>
        <span class="ct-act__go" aria-hidden="true">${arrow}</span>
      </a>
      <a class="ct-act" href="mailto:info@masaraja.com" data-cursor="hover">
        <i class="ct-act__ico">${ctIco.mail}</i>
        <span class="ct-act__txt"><b>البريد الإلكتروني</b><em dir="ltr">info@masaraja.com</em></span>
        <span class="ct-act__go" aria-hidden="true">${arrow}</span>
      </a>
      <a class="ct-act" href="${MAP_URL}" target="_blank" rel="noopener" data-cursor="hover">
        <i class="ct-act__ico">${ctIco.pin}</i>
        <span class="ct-act__txt"><b>حائل، المملكة العربية السعودية</b><em>الوسيطاء</em></span>
        <span class="ct-act__go" aria-hidden="true">${arrow}</span>
      </a>
    </aside>
  </section>

  <section class="ct-map wrap">
    <header class="ct-map__head">
      <h2 class="ct-map__title" data-split>من حائل... نرسم المسار<em class="ct-dot">.</em></h2>
      <p class="ct-map__lede" data-fade>في قلب مدينة حائل، حيث جبل أجا الذي نحمل اسمه. تعال زرنا أو ابدأ مشروعك من أي مكان.</p>
    </header>

    <div class="hmap" data-hmap data-lat="27.5001866" data-lon="41.6736825" data-cursor="view" data-cursor-label="اسحب">
      <div class="hmap__stage" data-hmap-stage>
        <canvas class="hmap__cv" data-hmap-cv></canvas>
        <div class="hmap__tint" aria-hidden="true"></div>
        <div class="hmap__glow" aria-hidden="true"></div>
        <div class="hmap__grid" aria-hidden="true"></div>
        <div class="hmap__vig" aria-hidden="true"></div>
        <div class="hmap__pin" data-hmap-pin>
          <span class="hmap__ring"></span><span class="hmap__ring"></span><span class="hmap__ring"></span>
          <span class="hmap__dot"></span>
          <span class="hmap__tag">${brandLogoImg('light', 'hmap__logo', 120)}</span>
        </div>
      </div>

      <div class="hmap__ctl">
        <button type="button" data-hmap-in aria-label="تكبير" data-cursor="hover">+</button>
        <button type="button" data-hmap-out aria-label="تصغير" data-cursor="hover">−</button>
        <button type="button" data-hmap-home aria-label="العودة للموقع" data-cursor="hover"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="3.500"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3"/></svg></button>
        <button type="button" data-hmap-replay aria-label="إعادة التحليق" data-cursor="hover"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12a8 8 0 1 0 2.600-5.900M4 4v4h4"/></svg></button>
      </div>

      <div class="hmap__card">
        ${brandLogoImg('light', 'hmap__card-logo', 150)}
        <p class="hmap__addr">الوسيطاء،<br/>حائل 55211</p>
        <div class="hmap__acts">
          <a class="hmap__btn hmap__btn--solid" href="${DIR_URL}" target="_blank" rel="noopener" data-cursor="hover"><span>الاتجاهات</span>${arrow}</a>
          <a class="hmap__btn" href="${MAP_URL}" target="_blank" rel="noopener" data-cursor="hover"><span>خرائط جوجل</span></a>
        </div>
      </div>
      <p class="hmap__credit" dir="ltr">© OpenStreetMap contributors</p>
    </div>
  </section>
  ${footer}
</div>`;
