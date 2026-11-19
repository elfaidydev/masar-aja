// الفوتر المشترك وزر النص المتحرك.

import { socialLinks } from './social.js';
import { arrow } from './icons.js';
import { brandLogoImg } from '../../brand.js';

const roll = (t) => `<span class="roll"><span class="roll__in"><span>${t}</span><span aria-hidden="true">${t}</span></span></span>`;

export const footer = `
  <footer class="footer">
    <div class="footer__panel">
      <section class="footer__lead" aria-labelledby="footer-lead-title">
        <div class="wrap fcta">
          <div class="fcta__text">
            <h2 id="footer-lead-title" class="fcta__title" data-split>لنرسم مسارك<br/><em>القادم.</em></h2>
            <p class="fcta__sub" data-fade>استراتيجية واضحة. إبداع يصنع الأثر.</p>
          </div>
          <div class="fcta__act" data-fade data-magnetic>
            <a href="/contact" data-link class="fcta__btn" data-cursor="hover">
              <span class="fcta__btn-t">ابدأ مشروعك</span>
              <span class="fcta__btn-i" aria-hidden="true">${arrow}</span>
            </a>
          </div>
        </div>
      </section>

      <div class="footer__body">
        <div class="wrap footer__body-inner">
          <div class="footer__grid">
            <div class="footer__brandcol" data-fade>
              <a href="/" data-link class="footer__brand" data-cursor="hover" aria-label="مسار أجا — الرئيسية">
                ${brandLogoImg('dark', 'footer__brand-img', 220)}
              </a>
              <p class="footer__tagline">وكالة تسويق متكاملة — نرسم المسار، ونصنع الأثر.</p>
              <p class="footer__cities"><span>حائل</span><span>المملكة العربية السعودية</span></p>
            </div>
            <div class="footer__col">
              <p class="footer__col-label">استكشف</p>
              <nav class="footer__nav" aria-label="روابط الموقع">
                <a href="/about" data-link data-cursor="hover">${roll('عن مسار أجا')}</a>
                <a href="/services" data-link data-cursor="hover">${roll('خدماتنا')}</a>
                <a href="/work" data-link data-cursor="hover">${roll('أعمالنا')}</a>
                <a href="/contact" data-link data-cursor="hover">${roll('ابدأ مشروعك')}</a>
              </nav>
            </div>
            <div class="footer__col">
              <p class="footer__col-label">تواصل</p>
              <nav class="footer__nav" aria-label="بيانات التواصل">
                <a href="mailto:info@masaraja.com" class="footer__mail" data-cursor="hover" dir="ltr">${roll('info@masaraja.com')}</a>
                <a href="tel:+966555678737" data-cursor="hover" dir="ltr">${roll('055 567 8737')}</a>
              </nav>
            </div>
            <div class="footer__col">
              <p class="footer__col-label">تابعنا</p>
              <nav class="footer__nav footer__soc" aria-label="شبكات التواصل">
                ${socialLinks}
              </nav>
            </div>
          </div>

          <div class="footer__bottom">
            <span>© 2026 مسار أجا. جميع الحقوق محفوظة.</span>
            <span class="footer__clock">التوقيت المحلي <b id="clock" dir="ltr">--:--</b></span>
            <button type="button" class="to-top" data-to-top data-cursor="hover">${roll('العودة للأعلى ↑')}</button>
          </div>
        </div>
      </div>
    </div>
  </footer>`;
