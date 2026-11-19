/** شعارات مسار أجا — نسخة للخلفيات الفاتحة والداكنة */
export const LOGO_ON_LIGHT = '/assets/logo/Masar-Aja-Logo-For-Light-Background.webp';
export const LOGO_ON_DARK = '/assets/logo/Masar-Aja-Logo-For-Dark-Background.webp';

/** @param {'light'|'dark'} tone */
export const brandLogoImg = (tone = 'light', className = 'brand-logo', width = 220) => {
  const src = tone === 'dark' ? LOGO_ON_DARK : LOGO_ON_LIGHT;
  return `<img class="${className}" src="${src}" alt="مسار أجا" width="${width}" height="56" loading="lazy" decoding="async" />`;
};