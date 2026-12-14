'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { setEngine } from '../lib/bus';
import { socialLinks } from '../lib/pages/shared/social.js';
import { LOGO_ON_DARK, LOGO_ON_LIGHT } from '../lib/brand';

export default function Shell({ children }) {
  const router = useRouter();

  useEffect(() => {
    let engine;
    let cancelled = false;
    import('../lib/engine').then(({ startEngine }) => {
      if (cancelled) return;
      engine = startEngine(router);
      setEngine(engine);
    });
    return () => {
      cancelled = true;
      engine?.destroy();
      setEngine(null);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <>
      <div className="cursor" aria-hidden="true">
        <div className="cursor__dot"></div>
        <div className="cursor__ring"><span className="cursor__label"></span></div>
      </div>

      <div className="curtain" aria-hidden="true">
        <svg className="curtain__svg curtain__svg--a" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M0 100 V101 H100 V100 Z" /></svg>
        <svg className="curtain__svg curtain__svg--b" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M0 100 V101 H100 V100 Z" /></svg>
        <div className="curtain__label">
          <div className="curtain__mask"><span></span></div>
          <i className="curtain__bar"></i>
        </div>
      </div>

      <header className="header">
        <a href="/" className="logo" data-link data-cursor="hover" aria-label="مسار أجا — الرئيسية">
          <img className="logo__img logo__img--light" src={LOGO_ON_LIGHT} alt="" width={200} height={48} decoding="async" />
          <img className="logo__img logo__img--dark" src={LOGO_ON_DARK} alt="" width={200} height={48} decoding="async" />
        </a>
        <nav className="nav nav--a" aria-label="التنقل الرئيسي">
          <a href="/" data-link data-cursor="hover" className="nav__link"><span data-text="الرئيسية">الرئيسية</span></a>
          <a href="/about" data-link data-cursor="hover" className="nav__link"><span data-text="عن مسار أجا">عن مسار أجا</span></a>
          <a href="/services" data-link data-cursor="hover" className="nav__link"><span data-text="خدماتنا">خدماتنا</span></a>
          <a href="/work" data-link data-cursor="hover" className="nav__link"><span data-text="أعمالنا">أعمالنا</span></a>
        </nav>
        <nav className="nav nav--b">
          <a href="/contact" data-link data-cursor="hover" className="nav__cta"><span>ابدأ مشروعك</span></a>
        </nav>
        <button className="burger" aria-label="القائمة" data-cursor="hover" data-magnetic>
          <span></span><span></span>
        </button>
      </header>

      <div className="menu" aria-hidden="true">
        <div className="menu__bg"></div>
        <div className="menu__inner">
          <a href="/" className="menu__logo" data-link data-cursor="hover" aria-label="مسار أجا — الرئيسية">
            <img src={LOGO_ON_DARK} alt="" width={220} height={56} decoding="async" />
          </a>
          <ul className="menu__list">
            <li><a href="/" data-link data-cursor="hover"><i>01</i><span>الرئيسية</span></a></li>
            <li><a href="/about" data-link data-cursor="hover"><i>02</i><span>عن مسار أجا</span></a></li>
            <li><a href="/services" data-link data-cursor="hover"><i>03</i><span>خدماتنا</span></a></li>
            <li><a href="/work" data-link data-cursor="hover"><i>04</i><span>أعمالنا</span></a></li>
            <li><a href="/contact" data-link data-cursor="hover"><i>05</i><span>ابدأ مشروعك</span></a></li>
          </ul>
          <div className="menu__foot">
            <a href="mailto:info@masaraja.com" data-cursor="hover">info@masaraja.com</a>
            <nav className="footer__soc menu__soc" aria-label="شبكات التواصل" dangerouslySetInnerHTML={{ __html: socialLinks }} />
          </div>
        </div>
      </div>

      <main id="app" className="app">{children}</main>
    </>
  );
}
