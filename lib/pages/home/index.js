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
      <defs><filter id="spray1" filterUnits="userSpaceOnUse" x="-60" y="-60" width="1144" height="760" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="13" result="b"/><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="5" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1 0 0 0 0" result="na"/><feComposite in="b" in2="na" operator="arithmetic" k1="0" k2="1.5" k3="1.7" k4="-1.2" result="m"/><feComponentTransfer in="m" result="t"><feFuncA type="discrete" tableValues="0 1"/></feComponentTransfer><feFlood flood-color="#a9e6e2"/><feComposite in2="t" operator="in"/></filter></defs>
      <path filter="url(#spray1)" fill="#000" d="M469 0 L286 0 L291 46 L301 67 L301 80 L297 89 L288 93 L278 88 L255 88 L221 97 L196 118 L188 134 L188 149 L180 174 L181 207 L185 219 L185 241 L198 300 L207 326 L204 345 L196 354 L180 341 L157 282 L142 264 L135 250 L91 212 L37 195 L17 199 L0 209 L0 388 L11 395 L21 421 L31 470 L32 490 L37 505 L38 551 L41 554 L64 559 L100 559 L116 556 L122 550 L123 531 L109 449 L94 386 L90 348 L102 361 L152 451 L179 473 L192 478 L230 477 L245 469 L260 455 L277 427 L286 399 L285 298 L274 249 L276 217 L283 209 L290 209 L305 219 L324 226 L353 230 L375 216 L387 195 L393 168 L390 99 L383 79 L380 50 L382 34 L392 20 L449 14 L465 6Z"/>
    </svg>
    <svg class="blob blob--2" viewBox="0 0 1024 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs><filter id="spray2" filterUnits="userSpaceOnUse" x="-60" y="-60" width="1144" height="760" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="13" result="b"/><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="11" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1 0 0 0 0" result="na"/><feComposite in="b" in2="na" operator="arithmetic" k1="0" k2="1.5" k3="1.7" k4="-1.2" result="m"/><feComponentTransfer in="m" result="t"><feFuncA type="discrete" tableValues="0 1"/></feComponentTransfer><feFlood flood-color="#18ada9"/><feComposite in2="t" operator="in"/></filter></defs>
      <path filter="url(#spray2)" fill="#000" d="M1005 419 L986 388 L971 376 L945 373 L930 377 L912 386 L885 406 L862 429 L812 490 L780 549 L770 562 L762 563 L758 559 L748 528 L728 499 L714 491 L688 487 L661 501 L629 540 L609 570 L596 602 L577 631 L570 634 L561 632 L504 593 L479 592 L465 600 L452 615 L447 625 L447 639 L669 639 L672 629 L678 624 L689 630 L691 639 L825 639 L850 601 L866 557 L896 520 L907 511 L913 511 L916 515 L916 538 L906 583 L907 607 L902 624 L902 639 L1023 639 L1023 567 L1009 568 L1005 562 L1012 485 L1012 445Z"/>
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
