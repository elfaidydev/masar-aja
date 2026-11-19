// صفحة الخدمات.

import { lpSteps, rtRes, rtWords, services, spDel, spGMap, spGroups } from './data.js';
import { arrow } from '../shared/icons.js';
import { rtArt } from './routeArt.js';
import { brandGroup } from '../shared/brands.js';
import { footer } from '../shared/footer.js';

export const servicesPage = () => `
<div class="page page--services" data-title="خدماتنا">
  <section class="sp-hero wrap">
    <div class="sp-hero__txt">
      <h1 class="ab-h1 sp-h1" data-fade><span>خدمات تصنع</span><span class="rw" aria-label="مسارك"><span class="rw__in" aria-hidden="true">${[...rtWords, rtWords[0]].map((w) => `<b>${w}<i class="ct-dot">.</i></b>`).join('')}</span></span></h1>
      <p class="ab-lede" data-fade>من الفكرة الأولى إلى حضور قوي في السوق، نقدم منظومة تسويقية متكاملة تحت سقف واحد: استراتيجية، هوية، محتوى، حملات، وإعلانات تقاس نتائجها.</p>
      <ul class="sp-hero__pts" data-fade>
        <li><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg></i><span>فريق واحد يغطي كل التخصصات</span></li>
        <li><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg></i><span>رؤية واحدة من الفكرة حتى النتيجة</span></li>
        <li><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg></i><span>نتائج تُقاس وتتحسن باستمرار</span></li>
      </ul>
      <div class="ab-hero__acts" data-fade>
        <a class="ab-btn ab-btn--solid" href="/contact" data-link data-cursor="hover"><span>ابدأ مشروعك</span>${arrow}</a>
        <a class="ab-btn" href="#sp-route" data-cursor="hover"><span>رحلة علامتك</span></a>
      </div>
    </div>
    <div class="sp-hv"><img src="/assets/services/sp-hero.webp" width="1228" height="1292" alt="مسار أجا يربط العلامات التجارية بمشاريعها" fetchpriority="high" decoding="async"></div>
  </section>

  <section class="ab-sec wrap sp-route" id="sp-route" aria-label="رحلة العلامة">
    <header class="ab-head">
      <h2 class="ab-h2" data-split>رحلة علامتك، محطة بمحطة<em class="ct-dot">.</em></h2>
      <p class="ab-lede ab-lede--c rt-lede" data-fade>ست محطات تغطي رحلة علامتك كاملة، من الفكرة الأولى حتى الأثر في السوق. انزل مع المسار لتعرف ما نقدمه في كل محطة.</p>
      <ol class="rt-ov" data-fade>${['الاستراتيجية', 'الهوية', 'المحتوى', 'الحملات', 'الإعلانات', 'المشاريع'].map((n, i) => `<li><b>${i + 1}</b>${n}</li>`).join('')}</ol>
    </header>
    <div class="rt" data-rt>
      <svg class="rt3__svg" aria-hidden="true"><defs><linearGradient id="rt3g" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="1000"><stop offset="0" stop-color="#34d3ce"/><stop offset="1" stop-color="#13908b"/></linearGradient></defs><path class="rt3__edge"/><path class="rt3__road"/><path class="rt3__prog" pathLength="1"/><path class="rt3__dash"/></svg>
      <span class="rt3__car" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg></span>
      ${spGroups.map((g, i) => {
        const dl = spGMap[i].flatMap((k) => spDel[k]).slice(0, 5);
        return `
      <article class="rt__s">
        <span class="rt__node"><b>${g.n}</b></span>
        <div class="rt__c">
          <h3 class="rt__t">${g.t}</h3>
          <p class="rt__d">${g.d}</p>
          <span class="rt__lb">ما نقدمه</span><ul class="rt__chips">${dl.map((d) => `<li>${d}</li>`).join('')}</ul>
          <p class="rt__r"><i aria-hidden="true">${arrow}</i><span><small>ما تحصل عليه</small>${rtRes[i]}</span></p>
        </div>
        <div class="rt__art" aria-hidden="true">${rtArt[i]}</div>
      </article>`;
      }).join('')}
      <div class="rt3__fin"><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg></i>وصلت علامتك للأثر</div>
    </div>
  </section>

  <section class="ab-sec sp-svm" id="sp-all">
    <header class="ab-head wrap">
      <h2 class="ab-h2" data-split>عشر خدمات، وجهة واحدة<em class="ct-dot">.</em></h2>
      <p class="ab-lede ab-lede--c" data-fade>اختر ما يناسب مرحلتك، أو اعتمد علينا في الرحلة كاملة.</p>
    </header>
    <ol class="svl">${services.map((x, i) => `<li><a class="svl__r" href="/contact" data-link data-cursor="hover"><span class="svl__n">${x.n}</span><span class="svl__t"><b>${x.t}</b><em>${spDel[i].slice(0, 2).join(' · ')}</em></span><i class="svl__a">${arrow}</i></a></li>`).join('')}</ol>
  </section>

  <section class="ab-sec wrap sp-loop">
    <header class="ab-head">
      <h2 class="ab-h2" data-split>دورة لا تتوقف<em class="ct-dot">.</em></h2>
      <p class="ab-lede ab-lede--c" data-fade>نعمل معك بدورة مستمرة: كل قياس يعيدنا إلى فهم أعمق، وكل فهم يقود إلى خطة أفضل.</p>
    </header>
    <div class="lp" data-fade>
      <div class="lp__ring"><svg class="cy__svg" viewBox="0 0 400 400" aria-hidden="true"><defs><linearGradient id="cyg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#34d3ce"/><stop offset="1" stop-color="#13908b"/></linearGradient></defs><circle cx="200" cy="200" r="190" class="cy__out"/><circle cx="200" cy="200" r="104" class="cy__in"/><path class="cy__arc" d="M326.9 140.8 A140 140 0 0 1 326.9 259.2"/><path class="cy__arc" d="M259.2 326.9 A140 140 0 0 1 140.8 326.9"/><path class="cy__arc" d="M73.1 259.2 A140 140 0 0 1 73.1 140.8"/><path class="cy__arc" d="M140.8 73.1 A140 140 0 0 1 259.2 73.1"/><path class="cy__hd" d="M323.4 247.6 L325.2 262.8 L337.9 254.4"/><path class="cy__hd" d="M152.4 323.4 L137.2 325.2 L145.6 337.9"/><path class="cy__hd" d="M76.6 152.4 L74.8 137.2 L62.1 145.6"/><path class="cy__hd" d="M247.6 76.6 L262.8 74.8 L254.4 62.1"/><g class="cy__dot"><circle cx="200" cy="60" r="7"/></g><g class="cy__node"><circle cx="299.0" cy="101.0" r="27" class="cy__nc"/><text x="299.0" y="108.0" text-anchor="middle" class="cy__nt">1</text></g><g class="cy__node"><circle cx="299.0" cy="299.0" r="27" class="cy__nc"/><text x="299.0" y="306.0" text-anchor="middle" class="cy__nt">2</text></g><g class="cy__node"><circle cx="101.0" cy="299.0" r="27" class="cy__nc"/><text x="101.0" y="306.0" text-anchor="middle" class="cy__nt">3</text></g><g class="cy__node"><circle cx="101.0" cy="101.0" r="27" class="cy__nc"/><text x="101.0" y="108.0" text-anchor="middle" class="cy__nt">4</text></g></svg><div class="lp__core"><b>مسارك</b><span>يتحسن مع كل دورة</span></div></div>
      ${lpSteps.map((x, i) => `<div class="lp__n lp__n--${i + 1}"><span class="lp__i">${i + 1}</span><div><h3>${x[0]}</h3><p>${x[1]}</p></div></div>`).join('')}
    </div>
  </section>

  <section class="ab-sec ab-clients sp-clients">
    <header class="ab-head wrap">
      <h2 class="ab-h2" data-split>علامات بدأت مسارها معنا<em class="ct-dot">.</em></h2>
    </header>
    <div class="marquee marquee--cards" data-marquee data-speed="46">
      <div class="marquee__track">${brandGroup()}${brandGroup()}</div>
    </div>
  </section>
  ${footer}
</div>`;
