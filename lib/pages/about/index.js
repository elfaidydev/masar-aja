// صفحة عن مسار أجا.

import { arrow } from '../shared/icons.js';
import { abPath, abPrinciples, abRoute, abSecIco, abSectors, abSteps, abValues, abWhy } from './data.js';
import { brandGroup } from '../shared/brands.js';
import { footer } from '../shared/footer.js';

export const about = () => `
<div class="page page--about" data-title="عن مسار أجا">
  <section class="ab-hero wrap">
    <div class="ab-hero__txt">
      <h1 class="ab-h1" data-split>نرسم مسارك...<br/>ونصنع أثرك<em class="ct-dot">.</em></h1>
      <p class="ab-lede" data-fade>مسار أجا وكالة تسويق سعودية، تجمع بين وضوح الاستراتيجية وقوة التنفيذ الإبداعي، لنقود العلامات التجارية من الفكرة الأولى إلى حضور قوي في السوق.</p>
      <div class="ab-hero__acts" data-fade>
        <a class="ab-btn ab-btn--solid" href="/contact" data-link data-cursor="hover"><span>ابدأ مشروعك</span>${arrow}</a>
        <a class="ab-btn" href="/services" data-link data-cursor="hover"><span>خدماتنا</span></a>
      </div>
    </div>
    <div class="ab-viz" aria-hidden="true">
      <i class="ab-viz__f ab-viz__f--1"></i><i class="ab-viz__f ab-viz__f--2"></i><i class="ab-viz__f ab-viz__f--3"></i><i class="ab-viz__f ab-viz__f--4"></i>
      <svg class="ab-viz__svg" viewBox="0 0 560 440" fill="none">
        <defs><linearGradient id="abVg" gradientUnits="userSpaceOnUse" x1="500" y1="350" x2="60" y2="80"><stop offset="0" stop-color="#7fe0dc"/><stop offset=".55" stop-color="#18ADA9"/><stop offset="1" stop-color="#0f8f8b"/></linearGradient></defs>
        <path class="ab-viz__ghost" d="${abPath}" />
        <path class="ab-viz__line" d="${abPath}" pathLength="1" />
        <g class="ab-viz__ping" transform="translate(60 80)"><circle r="20"/><circle r="20"/><circle r="20"/></g>
        <g transform="translate(500 350)"><g class="ab-viz__n" style="--d:3.3s"><circle class="ab-viz__halo" r="24" /><circle r="11" class="ab-viz__node" /><circle r="4" class="ab-viz__core" /></g></g><g transform="translate(290 210)"><g class="ab-viz__n" style="--d:4.5s"><circle class="ab-viz__halo" r="24" /><circle r="11" class="ab-viz__node" /><circle r="4" class="ab-viz__core" /></g></g><g transform="translate(60 80)"><g class="ab-viz__n ab-viz__n--end" style="--d:5.7s"><circle class="ab-viz__halo" r="24" /><circle r="11" class="ab-viz__node" /><circle r="4" class="ab-viz__core" /></g></g>
        <circle r="8" class="ab-viz__dot"><animateMotion dur="7s" repeatCount="indefinite" begin="5.8s" path="${abPath}" /></circle>
      </svg>
      <span class="ab-viz__tag" style="left:89.3%;top:79.5%;--d:3.3s"><b>01</b>الفكرة</span>
      <span class="ab-viz__tag" style="left:51.8%;top:47.7%;--d:4.5s"><b>02</b>الاستراتيجية</span>
      <span class="ab-viz__tag ab-viz__tag--on" style="left:10.7%;top:18.2%;--d:5.7s"><b>03</b>الأثر</span>
    </div>
  </section>

  <section class="ab-panel ab-panel--soft ab-story">
    <div class="wrap">
      <div class="ab-story__top">
        <h2 class="ab-h2" data-split>لكل علامة تجارية بداية تستحق أن تبنى بالشكل الصحيح<em class="ct-dot">.</em></h2>
        <div class="ab-story__body" data-fade>
          <p class="ab-story__lead">نؤمن أن النجاح لا يبدأ بالحملة الإعلانية، بل يبدأ بفهم العلامة التجارية، وتحليل السوق، ورسم مسار واضح يقودها نحو النمو.</p>
          <p>لهذا تأسست مسار أجا لتكون شريكا استراتيجيا يجمع بين الفكرة والإبداع والتنفيذ، ويقدم حلولا تسويقية متكاملة تساعد الشركات على بناء حضور قوي وصناعة أثر حقيقي.</p>
        </div>
      </div>
      <div class="ab-prin">
        ${abPrinciples.map((x, i) => `<article class="ab-prin__c" data-reveal data-cursor="hover"><span class="ab-prin__n">0${i + 1}</span><i class="ab-prin__ico">${x[2]}</i><div class="ab-prin__txt"><h3>${x[0]}</h3><p>${x[1]}</p></div><span class="ab-prin__go" aria-hidden="true">${arrow}</span></article>`).join('')}
      </div>
    </div>
  </section>

  <section class="ab-sec wrap ab-core">
    <header class="ab-head">
      <h2 class="ab-h2" data-split>بوصلتنا<em class="ct-dot">.</em></h2>
      <p class="ab-lede ab-lede--c" data-fade>رؤية تقودنا، ورسالة نحملها، وقيم نلتزم بها في كل مشروع.</p>
    </header>
    <div class="tri" data-tri>
      ${abRoute.map((st, i) => `<article class="tri__c${i ? '' : ' is-on'}" tabindex="0" data-cursor="hover" aria-expanded="${i ? 'false' : 'true'}"><span class="tri__big" aria-hidden="true">0${i + 1}</span><i class="tri__plus" aria-hidden="true"></i><div class="tri__f"><h3 class="tri__t">${st.t}</h3><div class="tri__b"><div class="tri__bi">${st.list ? `<ul class="tri__vals">${abValues.map((v) => `<li><i></i><b>${v[0]}</b><span>${v[1]}</span></li>`).join('')}</ul>` : `<p>${st.p}</p>`}</div></div></div></article>`).join('')}
    </div>
  </section>

  <section class="ab-sec wrap ab-path">
    <header class="ab-head">
      <h2 class="ab-h2" data-split>في مسار أجا لا نبدأ بالتنفيذ، بل نبدأ بالفهم<em class="ct-dot">.</em></h2>
    </header>
    <div class="pj" data-pj>
      <svg class="pj__svg" aria-hidden="true"><path class="pj__ghost" /><path class="pj__line" /><circle class="pj__ring" r="9" /><circle class="pj__pin" r="9" /></svg>
      <ol class="pj__list">
        ${abSteps.map((st, i) => `<li class="pj__s"><span class="pj__node">${i + 1}</span><article class="pj__c"><span class="pj__big" aria-hidden="true">0${i + 1}</span><h3>${st[0]}</h3><p>${st[1]}</p></article></li>`).join('')}
      </ol>
    </div>
    <p class="ab-path__note" data-fade>نحن لا نقدم حلولا جاهزة، بل نصنع حلولا تناسب أهدافك، لأن نجاح كل علامة تجارية يبدأ بمسار واضح.</p>
  </section>

  <section class="ab-panel ab-panel--soft ab-sectors">
    <div class="wrap">
      <header class="ab-head">
        <h2 class="ab-h2" data-split>القطاعات التي نخدمها<em class="ct-dot">.</em></h2>
        <p class="ab-lede ab-lede--c" data-fade>نقدم حلولا تسويقية واستراتيجية تناسب مختلف القطاعات، بما يتوافق مع أهداف كل جهة وجمهورها المستهدف.</p>
      </header>
      <ul class="sx">
        ${abSectors.map((x, i) => `<li class="sx__t" data-reveal data-cursor="hover"><i class="sx__ico">${abSecIco[i]}</i><b>${x}</b></li>`).join('')}
      </ul>
    </div>
  </section>

  <section class="ab-sec ab-clients">
    <header class="ab-head wrap">
      <h2 class="ab-h2" data-split>شركاء النجاح<em class="ct-dot">.</em></h2>
      <p class="ab-lede ab-lede--c" data-fade>علامات تجارية اختارت أن تبدأ مسارها معنا.</p>
    </header>
    <div class="marquee marquee--cards" data-marquee data-speed="46">
      <div class="marquee__track">${brandGroup()}${brandGroup()}</div>
    </div>
  </section>

  <section class="ab-sec wrap ab-why">
    <header class="ab-head ab-head--start">
      <h2 class="ab-h2" data-split>لماذا يختارنا عملاؤنا؟</h2>
      <p class="ab-lede" data-fade>لأننا نؤمن أن النجاح يبدأ بفهم احتياجات العميل، وينمو من خلال شراكة حقيقية تجمع بين التخطيط والإبداع والتنفيذ.</p>
    </header>
    <ol class="ab-why__list">
      ${abWhy.map((x, i) => `<li data-reveal><span>0${i + 1}</span><b>${x}</b></li>`).join('')}
    </ol>
  </section>

  ${footer}
</div>`;
