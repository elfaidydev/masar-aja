// الصفحة الرئيسية.

import { homeUp } from './float.js';
import { works } from '../work/data.js';
import { svcItemMarkup, svcList } from './services.js';
import { homeWorks } from './works.js';
import { homePlans } from './plans.js';
import { arrow } from '../shared/icons.js';
import { brandGroup } from '../shared/brands.js';
import { tstGroup } from './reviews.js';
import { footer } from '../shared/footer.js';

// ---------- مكونات الصفحة الرئيسية الجديدة ----------


// كبسولة وسائط داخل العنوان (نفس فكرة هيرو أعمالنا): فيديو يعمل أو غلاف عمل حقيقي
const heroWork = (slug) => works.find((w) => w.slug === slug) || works[0];
const heroCap = (slug, i) => {
  const w = heroWork(slug);
  return `<span class="wk-cap" style="--i:${i};--tone:${w.tone}" aria-hidden="true">${
    w.kind === 'video'
      ? `<video src="${w.src}" poster="${w.poster}" muted loop playsinline autoplay preload="metadata"></video>`
      : `<img src="${w.cover}" alt="" decoding="async">`}</span>`;
};

export const home = () => `
<div class="page page--home" data-title="الرئيسية">

  <!-- 1. الهيرو -->
  <section class="hero2">
    <svg class="blob blob--1" viewBox="0 0 1024 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <image href="/assets/spray/spray-a.webp" x="-60" y="-60" width="1144" height="760" preserveAspectRatio="none" decoding="async"/>
    </svg>
    <svg class="blob blob--2" viewBox="0 0 1024 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <image href="/assets/spray/spray-b.webp" x="-60" y="-60" width="1144" height="760" preserveAspectRatio="none" decoding="async"/>
    </svg>
    <div class="hero2__wrap">
      <h1 class="wk-title hh-title" aria-label="ما كان مختلفا يستحق مسارا يصنع له حضورا">
        <span class="wk-l" aria-hidden="true"><span class="wk-w" style="--i:0">ما كان</span>${heroCap('reel-01', 1)}<span class="wk-w" style="--i:2">مختلفا</span></span>
        <span class="wk-l" aria-hidden="true"><span class="wk-w" style="--i:3">يستحق</span><span class="wk-w hh-em" style="--i:4">مسارا</span>${heroCap('medal-strip', 5)}</span>
        <span class="wk-l" aria-hidden="true">${heroCap('hours-video', 6)}<span class="wk-w" style="--i:7">يصنع له</span><span class="wk-w hh-em" style="--i:8">حضورا</span></span>
      </h1>
    </div>
    <div class="hero2__cta">
      <a href="/work" data-link class="hbtn hbtn--ghost" data-cursor="hover" data-h-fade>شاهد أعمالنا</a>
      <a href="/contact" data-link class="hbtn hbtn--solid" data-cursor="hover" data-h-fade>ابدأ مشروعك</a>
    </div>
    <span class="hero2__scroll" aria-hidden="true"><i></i></span>
  </section>

  <!-- 2. الجملة المضيئة (تطفو وتُسحب لأعلى) -->
  ${homeUp}

  <!-- 3. الخدمات -->
  <section class="svc" data-svc>
    <div class="svc__head">
      <h2 class="svc__title" data-split>خدماتنا<em>.</em></h2>
      <p class="svc__lede" data-fade>إحدى عشرة خدمة تغطي رحلة علامتك كاملة، اختر ما يناسبك أو اعتمد علينا في الرحلة كلها.</p>
    </div>
    <ol class="svq" data-svc-grid>${svcList.map((c) => svcItemMarkup(c)).join('')}
    </ol>
    <div class="svc__more" data-fade>
      <a href="/services" data-link class="pill-btn" data-cursor="hover" data-magnetic><span>تفاصيل الخدمات</span>${arrow}</a>
    </div>
  </section>

  <!-- 4. علامات نعمل معها -->
  <section class="brands">
    <div class="wrap brands__head">
      <h2 class="brands__title" data-split>شركاء المسار</h2>
      <p class="brands__p" data-fade>نشارك علامات طموحة في صياغة هويات جريئة وأفكار مؤثرة وبصريات تبرز وسط الزحام.</p>
    </div>
    <div class="marquee marquee--cards" data-marquee data-speed="46">
      <div class="marquee__track">${brandGroup().repeat(6)}</div>
    </div>
  </section>

  <!-- 4b. باقات مسار -->
  ${homePlans}

  <!-- 5. أعمالنا — شريط انتقالي (الأعمال في works.js) -->
  ${homeWorks}

  <!-- 6. آراء العملاء -->
  <section class="tst" data-tst>
    <div class="wrap tst__head">
      <h2 class="tst__title" data-split>ماذا يقول عملاؤنا</h2>
      <p class="tst__sub" data-fade>شراكات حقيقية، نتائج ملموسة، وثقة نبنيها يوما بعد يوم.</p>
    </div>
    <div class="tst__rail">
      <div class="marquee marquee--tst" data-marquee data-drag data-pause-hover data-speed="24" data-dir="-1">
        <div class="marquee__track">${tstGroup()}${tstGroup()}</div>
      </div>
    </div>
  </section>

  ${footer}
</div>`;
