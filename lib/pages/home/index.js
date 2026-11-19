// الصفحة الرئيسية.

import { homeUp } from './float.js';
import { svcCardMarkup, svcCards } from './services.js';
import { arrow, heart } from '../shared/icons.js';
import { brandGroup } from '../shared/brands.js';
import { tstGroup } from './reviews.js';
import { footer } from '../shared/footer.js';

// ---------- مكونات الصفحة الرئيسية الجديدة ----------
const heroChip = (k) => {
  const src = ['/assets/hero/hero-1.webp', '/assets/hero/hero-2.webp', '/assets/hero/hero-3.webp'][k];
  const alt = ['حملة إعلانية', 'منتج وفخامة', 'تجربة رقمية'][k];
  return `<img src="${src}" alt="${alt}" width="400" height="300" loading="eager" decoding="async" />`;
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
      <h1 class="hero2__title" data-split>
        <span class="hero2__line hero2__line--1"><span class="bk">أفكار</span> <span class="chip-img chip-img--0">${heroChip(0)}</span> <span class="lt">جريئة</span></span><br/>
        <span class="hero2__line hero2__line--2"><span class="chip-img chip-img--1">${heroChip(1)}</span> <span class="lt">تصنع</span> <span class="bk bk--p">لعلامتك</span></span><br/>
        <span class="hero2__line hero2__line--3"><span class="bk">حضورا</span> <span class="lt">لا ينسى</span> <span class="chip-img chip-img--2">${heroChip(2)}</span></span>
      </h1>
    </div>
    <div class="hero2__cta">
      <a href="/work" data-link class="hbtn hbtn--ghost" data-cursor="hover" data-h-fade>شاهد أعمالنا</a>
      <a href="/contact" data-link class="hbtn hbtn--solid" data-cursor="hover" data-h-fade>ابدأ مشروعك</a>
    </div>
  </section>

  <!-- 2. الجملة المضيئة (تطفو وتُسحب لأعلى) -->
  ${homeUp}

  <!-- 3. الخدمات -->
  <section class="svc" data-svc>
    <div class="svc__head">
      <div class="svc__head-main">
        <h2 class="svc__title" data-split>خدماتنا<em>.</em></h2>
      </div>
      <p class="svc__lede" data-fade>منظومة تسويقية متكاملة، من الفكرة الأولى حتى أثر يُقاس، كل خدمة فيها تعمل بتناغم مع الأخرى.</p>
    </div>
    <div class="svc__grid" data-svc-grid>
      ${svcCards.map((c) => svcCardMarkup(c)).join('')}
    </div>
  </section>

  <!-- 4. علامات نعمل معها -->
  <section class="brands">
    <div class="wrap brands__head">
      <h2 class="brands__title" data-split>علامات ${heart} نعمل<br/>معها</h2>
      <p class="brands__p" data-fade>نشارك علامات طموحة في صياغة هويات جريئة وأفكار مؤثرة وبصريات تبرز وسط الزحام.</p>
    </div>
    <div class="marquee marquee--cards" data-marquee data-speed="46">
      <div class="marquee__track">${brandGroup()}${brandGroup()}</div>
    </div>
  </section>

  <!-- 5. أعمالنا — مشهد فيديو واحد (Cuberto) + توسّع بالسكرول -->
  <section class="showreel" data-showreel>
    <div class="showreel__track" data-impact-vid>
      <div class="showreel__pin" data-impact-vid-pin>
        <div class="wrap showreel__head" data-showreel-head>
          <h2 class="showreel__title h2" data-split>أعمال صنعت أثراً</h2>
          <p class="showreel__lede" data-fade>نختار من مشاريعنا ما يعبّر عن أسلوبنا — وفيديو قصير يلخّص طريقة التنفيذ.</p>
          <a href="/work" data-link class="pill-btn showreel__cta" data-cursor="hover" data-magnetic><span>كل الأعمال</span>${arrow}</a>
        </div>
        <div class="showreel__stage" data-showreel-stage>
          <div class="showreel__veil" data-impact-vid-veil aria-hidden="true"></div>
          <figure class="showreel__frame" data-impact-vid-frame>
            <video class="showreel__video" data-impact-vid-el muted playsinline loop preload="none" aria-hidden="true"></video>
            <div class="showreel__ph" data-impact-vid-ph>
              <span class="showreel__play" aria-hidden="true">
                <svg viewBox="0 0 64 64" fill="none"><circle cx="32" cy="32" r="30" stroke="currentColor" stroke-width="1.5" opacity=".35"/><path d="M27.5 22v20c0 .65.7 1.05 1.2.75l15.4-9.1c.5-.3.5-.95 0-1.25l-15.4-9A1 1 0 0 0 27.5 22Z" fill="currentColor"/></svg>
              </span>
            </div>
          </figure>
        </div>
      </div>
    </div>
  </section>

  <!-- 6. آراء العملاء -->
  <section class="tst" data-tst>
    <div class="wrap tst__head">
      <h2 class="tst__title" data-split>ماذا يقول عملاؤنا</h2>
      <p class="tst__sub" data-fade>شراكات حقيقية، نتائج ملموسة، وثقة نبنيها يوما بعد يوم.</p>
    </div>
    <div class="tst__rail">
      <div class="marquee marquee--tst" data-marquee data-pause-hover data-speed="40" data-dir="-1">
        <div class="marquee__track">${tstGroup()}${tstGroup()}</div>
      </div>
    </div>
  </section>

  ${footer}
</div>`;
