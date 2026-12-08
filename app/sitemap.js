import { works } from '../lib/pages/work/data.js';
import { SITE, SITE_URL, LAST_MOD, abs } from '../lib/seo.js';

/* صفحات الموقع المفهرسة فقط (بدون /qr و /404). lastModified ثابت يتغير عند تعديل المحتوى فعلا، لا مع كل طلب. */
export default function sitemap() {
  const workImages = works
    .map((w) => (w.kind === 'video' ? w.poster : w.src))
    .filter((s) => typeof s === 'string' && s.startsWith('/') && /\.(webp|jpe?g|png)$/i.test(s))
    .slice(0, 20)
    .map(abs);

  return [
    { url: `${SITE_URL}/`, lastModified: LAST_MOD, changeFrequency: 'weekly', priority: 1, images: [abs(SITE.og), abs(SITE.logo)] },
    { url: `${SITE_URL}/services`, lastModified: LAST_MOD, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${SITE_URL}/work`, lastModified: LAST_MOD, changeFrequency: 'weekly', priority: 0.9, images: workImages },
    { url: `${SITE_URL}/about`, lastModified: LAST_MOD, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE_URL}/contact`, lastModified: LAST_MOD, changeFrequency: 'yearly', priority: 0.8 },
  ];
}
