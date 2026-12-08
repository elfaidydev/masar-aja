// المصدر الوحيد لكل ما يخص SEO: بيانات الشركة، ميتاداتا كل صفحة، والبيانات المنظمة (JSON-LD).
// أي تعديل في العنوان أو الوصف أو بيانات التواصل يتم هنا فقط.

import { MAP_URL } from './pages/contact/data.js';
import { services } from './pages/services/data.js';

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://masaraja.com').replace(/\/+$/, '');
export const LAST_MOD = '2026-12-08';

export const SITE = {
  name: 'مسار أجا',
  nameEn: 'Masar Aja',
  tagline: 'نرسم المسار، ونصنع الأثر.',
  phone: '+966555678737',
  email: 'info@masaraja.com',
  twitter: '@masar_aja',
  logo: '/assets/logo/Masar-Aja-Logo-For-Light-Background.webp',
  og: '/og/masar-aja.png',
  geo: { lat: 27.5001866, lng: 41.6736825 },
  address: { street: 'الوسيطاء', city: 'حائل', region: 'منطقة حائل', country: 'SA' },
  social: [
    'https://www.instagram.com/masaraja.s',
    'https://www.tiktok.com/@masaraja.sa',
    'https://x.com/masar_aja',
    'https://snapchat.com/t/WAN6rPzD',
  ],
};

export const abs = (p) => (/^https?:/.test(p) ? p : `${SITE_URL}${p.startsWith('/') ? '' : '/'}${p}`);

/* عنوان ووصف وكلمات كل صفحة (الوصف 120–160 حرفا، والعنوان قبل لاحقة «| مسار أجا» لا يتجاوز ~45 حرفا) */
export const PAGES = {
  '/': {
    title: { absolute: 'مسار أجا | وكالة تسويق متكاملة في حائل' },
    description: 'مسار أجا وكالة تسويق متكاملة في حائل: استراتيجية وهوية بصرية وإدارة سوشيال ميديا وحملات إبداعية وإعلانات رقمية ومواقع ومتاجر سلة. نرسم المسار ونصنع الأثر.',
    keywords: ['وكالة تسويق في حائل', 'شركة تسويق حائل', 'تسويق رقمي حائل', 'وكالة تسويق متكاملة', 'إدارة حسابات السوشيال ميديا', 'تصميم هوية بصرية', 'حملات إعلانية', 'مسار أجا'],
    name: 'الرئيسية',
    type: 'WebPage',
  },
  '/services': {
    title: 'خدمات التسويق والهوية والسوشيال ميديا في حائل',
    description: 'خدمات مسار أجا: استراتيجيات تسويقية وهوية تجارية وتصميم إبداعي وإدارة سوشيال ميديا وصناعة محتوى وحملات وعلاقات عامة وإعلانات رقمية ومواقع ومتاجر سلة.',
    keywords: ['خدمات التسويق', 'بناء الهوية التجارية', 'إدارة التواصل الاجتماعي', 'صناعة المحتوى', 'الإعلانات الرقمية', 'العلاقات العامة', 'تصميم متجر سلة', 'تصميم مواقع إلكترونية', 'استشارات تسويقية'],
    name: 'خدماتنا',
    type: 'CollectionPage',
  },
  '/work': {
    title: 'أعمالنا: حملات وهويات ومحتوى مرئي',
    description: 'أعمال مسار أجا: حملات إبداعية وهويات بصرية ومحتوى مرئي وفعاليات صنعناها لعلامات وعملاء في السعودية. شاهد نماذج من مشاريعنا.',
    keywords: ['أعمال وكالة تسويق', 'نماذج حملات تسويقية', 'تصميم هويات', 'إنتاج فيديو وريلز', 'مسار أجا أعمال'],
    name: 'أعمالنا',
    type: 'CollectionPage',
  },
  '/about': {
    title: 'عن مسار أجا: وكالة تسويق سعودية من حائل',
    description: 'تعرف على مسار أجا: وكالة تسويق سعودية من حائل تجمع بين وضوح الاستراتيجية وقوة التنفيذ الإبداعي، لنقود علامتك من الفكرة إلى الأثر.',
    keywords: ['عن مسار أجا', 'وكالة تسويق سعودية', 'شريك تسويقي استراتيجي', 'وكالة إبداعية حائل'],
    name: 'عن مسار أجا',
    type: 'AboutPage',
  },
  '/contact': {
    title: 'تواصل معنا وابدأ مشروعك',
    description: 'تواصل مع مسار أجا في حائل عبر واتساب 0555678737 أو info@masaraja.com، أو أرسل تفاصيل مشروعك لنرسم لك مسارا تسويقيا واضحا.',
    keywords: ['تواصل مع وكالة تسويق', 'اطلب خدمة تسويق', 'واتساب مسار أجا', 'مسار أجا حائل'],
    name: 'تواصل معنا',
    type: 'ContactPage',
  },
};

const titleText = (t) => (typeof t === 'string' ? `${t} | ${SITE.name}` : t.absolute);

/** ميتاداتا Next لصفحة: عنوان، وصف، canonical، Open Graph، Twitter، robots */
export function pageMetadata(path) {
  const p = PAGES[path];
  const url = abs(path);
  const full = titleText(p.title);
  const image = { url: abs(SITE.og), width: 1200, height: 630, alt: `${SITE.name} — وكالة تسويق متكاملة` };
  return {
    title: p.title,
    description: p.description,
    keywords: p.keywords,
    alternates: { canonical: url, languages: { 'ar-SA': url, ar: url, 'x-default': url } },
    openGraph: { type: 'website', url, siteName: SITE.name, locale: 'ar_SA', title: full, description: p.description, images: [image] },
    twitter: { card: 'summary_large_image', site: SITE.twitter, creator: SITE.twitter, title: full, description: p.description, images: [image.url] },
  };
}

/* ---------- JSON-LD ---------- */
const ORG_ID = `${SITE_URL}/#organization`;
const SITE_ID = `${SITE_URL}/#website`;

const orgNode = () => ({
  '@type': 'ProfessionalService',
  '@id': ORG_ID,
  name: SITE.name,
  alternateName: [SITE.nameEn, 'مسار أجا للتسويق'],
  url: `${SITE_URL}/`,
  description: PAGES['/'].description,
  slogan: SITE.tagline,
  logo: { '@type': 'ImageObject', '@id': `${SITE_URL}/#logo`, url: abs(SITE.logo), contentUrl: abs(SITE.logo), caption: SITE.name },
  image: [abs(SITE.og)],
  telephone: SITE.phone,
  email: SITE.email,
  address: { '@type': 'PostalAddress', streetAddress: SITE.address.street, addressLocality: SITE.address.city, addressRegion: SITE.address.region, addressCountry: SITE.address.country },
  geo: { '@type': 'GeoCoordinates', latitude: SITE.geo.lat, longitude: SITE.geo.lng },
  hasMap: MAP_URL,
  areaServed: [{ '@type': 'Country', name: 'المملكة العربية السعودية' }, { '@type': 'AdministrativeArea', name: 'منطقة حائل' }],
  knowsLanguage: 'ar',
  sameAs: SITE.social,
  contactPoint: [{ '@type': 'ContactPoint', contactType: 'customer service', telephone: SITE.phone, email: SITE.email, areaServed: 'SA', availableLanguage: ['ar'] }],
  makesOffer: services.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.t, description: s.d, provider: { '@id': ORG_ID }, areaServed: 'SA' } })),
});

const siteNode = () => ({
  '@type': 'WebSite',
  '@id': SITE_ID,
  url: `${SITE_URL}/`,
  name: SITE.name,
  alternateName: `${SITE.name} — وكالة تسويق متكاملة`,
  description: PAGES['/'].description,
  inLanguage: 'ar-SA',
  publisher: { '@id': ORG_ID },
});

/** بيانات الموقع كله (الشركة + الموقع): تُحقن في layout */
export const siteSchema = () => ({ '@context': 'https://schema.org', '@graph': [orgNode(), siteNode()] });

/** بيانات صفحة: نوع الصفحة + مسار التنقل (+ قائمة الخدمات في صفحة الخدمات) */
export function pageSchema(path) {
  const p = PAGES[path];
  const url = abs(path);
  const nodes = [
    {
      '@type': p.type,
      '@id': `${url}#webpage`,
      url,
      name: titleText(p.title),
      description: p.description,
      inLanguage: 'ar-SA',
      isPartOf: { '@id': SITE_ID },
      about: { '@id': ORG_ID },
      primaryImageOfPage: { '@type': 'ImageObject', url: abs(SITE.og), width: 1200, height: 630 },
      breadcrumb: { '@id': `${url}#breadcrumb` },
      dateModified: LAST_MOD,
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'الرئيسية', item: `${SITE_URL}/` },
        ...(path === '/' ? [] : [{ '@type': 'ListItem', position: 2, name: p.name, item: url }]),
      ],
    },
  ];
  if (path === '/services') {
    nodes.push({
      '@type': 'ItemList',
      '@id': `${url}#services`,
      name: 'خدمات مسار أجا',
      itemListElement: services.map((s, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: { '@type': 'Service', name: s.t, description: s.d, provider: { '@id': ORG_ID }, areaServed: 'SA', serviceType: s.t },
      })),
    });
  }
  return { '@context': 'https://schema.org', '@graph': nodes };
}
