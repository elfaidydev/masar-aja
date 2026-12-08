// صفحة /qr: أول ما يشوفه العميل بعد مسح كود الـQR. صفحة هبوط للموبايل: هوية + تواصل + سوشيال + أعمال + موقع.
// بلا سكربتات: الحركة كلها CSS، وظهور الأقسام عند التمرير بـ scroll-driven animations (مع بديل ظاهر دائما).

import { MAP_URL, DIR_URL, WA_URL } from '../contact/data.js';

const I = {
  web: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.7 3.9 5.7 3.9 9s-1.3 6.3-3.9 9c-2.6-2.7-3.9-5.7-3.9-9S9.4 5.7 12 3z"/></svg>',
  wa: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2a9.9 9.9 0 0 0-8.5 14.95L2 22l5.2-1.5A9.93 9.93 0 1 0 12.04 2zm0 1.8a8.13 8.13 0 1 1-4.2 15.1l-.3-.18-3 .87.9-2.9-.2-.3A8.13 8.13 0 0 1 12.04 3.8zm-3 4.1c-.2 0-.5.07-.75.35-.25.28-1 .97-1 2.4s1.03 2.8 1.18 3c.14.2 2 3.2 4.9 4.35 2.4.95 2.9.76 3.4.7.52-.05 1.7-.7 1.93-1.37.24-.67.24-1.25.17-1.37-.07-.12-.26-.2-.55-.33-.28-.15-1.7-.84-1.96-.93-.27-.1-.46-.15-.65.14-.2.28-.74.93-.9 1.12-.17.2-.33.22-.62.08-.28-.15-1.2-.44-2.3-1.4-.85-.76-1.42-1.7-1.6-1.98-.16-.28 0-.44.13-.58.13-.13.3-.33.43-.5.14-.16.2-.28.3-.47.08-.2.04-.36-.03-.5-.07-.15-.64-1.58-.9-2.16-.23-.55-.47-.5-.65-.5z"/></svg>',
  tel: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
  nav: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="m3 11 18-8-8 18-2-8-8-2z"/></svg>',
  user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="10" cy="8" r="4"/><path d="M3 21c1-4 4-6 7-6s6 2 7 6M19 4v5M16.5 6.5h5"/></svg>',
  snap: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.2.8c1 0 4.35.28 5.93 3.82.53 1.19.4 3.22.3 4.85l-.01.06-.03.5c.08.05.2.09.4.09.3-.02.66-.12 1.04-.3.16-.09.34-.1.46-.1.18 0 .36.03.51.09.45.15.73.48.73.84.02.45-.39.84-1.21 1.17l-.35.12c-.45.14-1.14.36-1.33.81-.09.22-.06.52.12.87l.02.01c.06.14 1.53 3.48 4.79 4.02.26.04.44.27.42.51 0 .08-.02.15-.05.23-.24.57-1.27.99-3.15 1.27-.06.09-.12.38-.16.57-.03.18-.07.36-.13.55-.08.27-.27.4-.56.4h-.03c-.14 0-.31-.03-.54-.07-.36-.08-.77-.14-1.27-.14-.3 0-.6.02-.91.07-.6.1-1.12.46-1.72.88-.85.6-1.83 1.29-3.29 1.29-.06 0-.12-.02-.18-.02h-.15c-1.47 0-2.43-.68-3.28-1.29-.6-.42-1.11-.78-1.71-.88-.31-.05-.63-.07-.93-.07-.54 0-.96.09-1.27.15-.21.04-.39.07-.54.07-.37 0-.52-.22-.58-.42-.06-.19-.09-.39-.14-.57-.05-.18-.1-.49-.17-.57-1.92-.22-2.95-.64-3.19-1.23-.03-.06-.05-.15-.06-.22-.01-.24.17-.47.42-.51 3.26-.54 4.73-3.88 4.79-4.02l.02-.03c.18-.35.22-.65.12-.87-.2-.43-.88-.66-1.33-.81l-.34-.12c-.81-.33-1.21-.72-1.21-1.17 0-.36.28-.69.73-.84.15-.06.33-.09.51-.09.12 0 .3.02.46.1.37.18.73.29 1.03.3.2 0 .33-.04.4-.09l-.03-.5-.01-.06c-.1-1.63-.23-3.65.3-4.85C7.86 1.07 11.22.8 12.2.8z"/></svg>',
  ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none"/></svg>',
  tt: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.6 3c.3 2.4 1.7 3.9 4 4.1v3a7 7 0 0 1-4-1.2v6.2a6 6 0 1 1-6-6c.3 0 .6 0 .9.1v3.1a3 3 0 1 0 2.1 2.9V3h3z"/></svg>',
  x: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.8 3h3L14.2 10.6 22 21h-6.1l-4.8-6.3L5.6 21h-3l7-8.1L2.2 3h6.3l4.3 5.8L17.8 3zm-1 16.2h1.7L7.3 4.7H5.5l11.3 14.5z"/></svg>',
  arr: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M17 7 7 17M9 7H17V15"/></svg>',
};

/* خريطة خاصة بنا بدل iframe جوجل: بلاطات داكنة (Esri Dark Gray) تتلوّن بهوية الموقع، ومركزها موقع الوكالة بالضبط. */
const TILE = (() => {
  const lat = 27.5001866, lon = 41.6736825, z = 16, n = 2 ** z;
  const x = ((lon + 180) / 360) * n;
  const r = (lat * Math.PI) / 180;
  const y = ((1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2) * n;
  const out = [], lbl = [];
  for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
    const tx = Math.floor(x) + dx, ty = Math.floor(y) + dy;
    const pos = `left:calc(50% + ${((tx - x) * 256).toFixed(1)}px);top:calc(50% + ${((ty - y) * 256).toFixed(1)}px)`;
    const u = (layer) => `https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/${layer}/MapServer/tile/${z}/${ty}/${tx}`;
    out.push(`<img src="${u('World_Dark_Gray_Base')}" alt="" width="256" height="256" decoding="async" draggable="false" style="${pos}"/>`);
    lbl.push(`<img src="${u('World_Dark_Gray_Reference')}" alt="" width="256" height="256" decoding="async" draggable="false" style="${pos}"/>`);
  }
  return out.join('') + '<span class="lbl">' + lbl.join('') + '</span>';
})();

const PIN = '<svg viewBox="0 0 40 52" width="36" height="47" aria-hidden="true"><path d="M20 0C9 0 0 8.7 0 19.5 0 33 20 52 20 52s20-19 20-32.5C40 8.7 31 0 20 0z" fill="#fff"/><circle cx="20" cy="19.5" r="8" fill="#18ada9"/></svg>';

const social = [
  ['ig', 'إنستغرام', '@masaraja.s', 'https://www.instagram.com/masaraja.s'],
  ['tt', 'تيك توك', '@masaraja.sa', 'https://www.tiktok.com/@masaraja.sa'],
  ['snap', 'سناب شات', 'تابعنا على سناب', 'https://snapchat.com/t/WAN6rPzD'],
  ['x', 'إكس', '@masar_aja', 'https://x.com/masar_aja'],
];

export const qr = () => `
<div class="page page--qr" data-title="مسار أجا — وكالة تسويق متكاملة">
  <div class="lp">
    <i class="lp__aur lp__aur--1" aria-hidden="true"></i>
    <i class="lp__aur lp__aur--2" aria-hidden="true"></i>
    <i class="lp__aur lp__aur--3" aria-hidden="true"></i>

    <main class="lp__col">
      <header class="lp__hero">
        <img class="lp__logo" src="/assets/logo/Masar-Aja-Logo-For-Dark-Background.webp" alt="مسار أجا" width="700" height="233" decoding="async" fetchpriority="high"/>
        <p class="lp__tag"><span style="--i:0">وكالة</span> <span style="--i:1">تسويق</span> <span style="--i:2">متكاملة</span></p>
        <p class="lp__tag lp__tag--b"><span style="--i:3">نرسم</span> <span style="--i:4">المسار،</span> <span style="--i:5" class="em">ونصنع</span> <span style="--i:6" class="em">الأثر.</span></p>
      </header>

      <a class="lp__main" data-rv href="https://masaraja.com" target="_blank" rel="noopener">
        <span class="lp__main-i">${I.web}</span>
        <span class="lp__main-t"><b>زيارة موقعنا الإلكتروني</b><em dir="ltr">masaraja.com</em></span>
        <span class="lp__main-a">${I.arr}</span>
      </a>

      <nav class="lp__quick" aria-label="تواصل سريع">
        <a class="q q--wa" data-rv href="${WA_URL}" target="_blank" rel="noopener"><span class="q__i">${I.wa}</span><b>واتساب</b></a>
        <a class="q" data-rv href="tel:+966555678737"><span class="q__i">${I.tel}</span><b>اتصال</b></a>
        <a class="q" data-rv href="mailto:info@masaraja.com"><span class="q__i">${I.mail}</span><b>إيميل</b></a>
      </nav>

      <a class="lp__save" data-rv href="/masar-aja.vcf" type="text/vcard">${I.user}<span>احفظ جهة الاتصال في جوالك</span></a>

      <section class="lp__sec" aria-label="حساباتنا">
        <h2 class="lp__h" data-rv><span>تابعنا</span></h2>
        <div class="lp__soc">
          ${social.map(([k, n, h, u], i) => `<a class="s s--${k}" data-rv href="${u}" target="_blank" rel="noopener" style="--i:${i}"><span class="s__i">${I[k]}</span><span class="s__t"><b>${n}</b><em dir="auto">${h}</em></span><span class="s__a">${I.arr}</span></a>`).join('')}
        </div>
      </section>

      <section class="lp__sec" aria-label="موقعنا">
        <h2 class="lp__h" data-rv><span>موقعنا</span></h2>
        <div class="lp__loc">
          <div class="lp__map" data-rv>
            <div class="lp__tiles" aria-hidden="true">${TILE}</div>
            <span class="lp__pinw" aria-hidden="true"><i></i><i></i><em></em>${PIN}</span>
            <a class="lp__map-hit" href="${MAP_URL}" target="_blank" rel="noopener" aria-label="افتح موقعنا في خرائط جوجل"></a>
            <span class="lp__map-t"><b>الوسيطاء، حائل</b></span>
            <small class="lp__attr" dir="ltr">© Esri · © OpenStreetMap</small>
          </div>
          <div class="lp__loc-b" data-rv>
            <a href="${MAP_URL}" target="_blank" rel="noopener">${I.pin}<span>افتح الخريطة</span></a>
            <a class="go" href="${DIR_URL}" target="_blank" rel="noopener">${I.nav}<span>ابدأ الاتجاهات</span></a>
          </div>
        </div>
      </section>

      <footer class="lp__foot" data-rv>
        <p>من حائل... نرسم المسار<i>.</i></p>
        <small>© مسار أجا</small>
      </footer>
    </main>
  </div>
</div>`;
