import '@fontsource/cairo/arabic-200.css';
import '@fontsource/cairo/arabic-900.css';
import './globals.css';
import Shell from '../components/Shell';
import JsonLd from '../components/JsonLd';
import { SITE, SITE_URL, PAGES, abs, siteSchema } from '../lib/seo.js';

const home = PAGES['/'];

export const metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE.name,
  title: { default: home.title.absolute, template: `%s | ${SITE.name}` },
  description: home.description,
  keywords: home.keywords,
  authors: [{ name: SITE.name, url: SITE_URL }],
  creator: SITE.name,
  publisher: SITE.name,
  category: 'marketing',
  referrer: 'origin-when-cross-origin',
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
  },
  openGraph: {
    type: 'website',
    locale: 'ar_SA',
    siteName: SITE.name,
    title: home.title.absolute,
    description: home.description,
    images: [{ url: abs(SITE.og), width: 1200, height: 630, alt: `${SITE.name} — وكالة تسويق متكاملة` }],
  },
  twitter: { card: 'summary_large_image', site: SITE.twitter, creator: SITE.twitter },
  /* الأيقونات تُضاف تلقائيا من app/icon.png و app/apple-icon.png و app/favicon.ico */
  manifest: '/manifest.webmanifest',
  /* أضف الأكواد في متغيرات البيئة بعد ربط الموقع في Search Console / Bing Webmaster (اختياري) */
  verification: {
    ...(process.env.NEXT_PUBLIC_GSC_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION } : {}),
    ...(process.env.NEXT_PUBLIC_BING_VERIFICATION ? { other: { 'msvalidate.01': process.env.NEXT_PUBLIC_BING_VERIFICATION } } : {}),
  },
  /* إشارات محلية (حائل) لمحركات البحث */
  other: {
    'geo.region': 'SA-06',
    'geo.placename': 'حائل',
    'geo.position': `${SITE.geo.lat};${SITE.geo.lng}`,
    ICBM: `${SITE.geo.lat}, ${SITE.geo.lng}`,
  },
};

export const viewport = { width: 'device-width', initialScale: 1, themeColor: '#18ada9', colorScheme: 'light' };

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <head>
        {[1, 2, 4].map((i) => (
          <link key={i} rel="preload" as="font" type="font/woff2" href={`/assets/alexandria-${i}.woff2`} crossOrigin="anonymous" />
        ))}
        <link rel="stylesheet" href="/assets/alexandria.css" />
      </head>
      <body className="is-loading" suppressHydrationWarning>
        <JsonLd data={siteSchema()} />
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
