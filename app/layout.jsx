import '@fontsource/cairo/arabic-200.css';
import '@fontsource/cairo/arabic-900.css';
import './globals.css';
import Shell from '../components/Shell';

const siteIcon = '/assets/logo/Masar-Aja-Logo-For-Light-Background.webp';

export const metadata = {
  title: 'مسار أجا — وكالة تسويق متكاملة',
  description: 'مسار أجا وكالة تسويق متكاملة ترسم لعلامتك مسارا واضحا نحو النمو.',
  icons: {
    icon: [{ url: siteIcon, type: 'image/webp' }],
    apple: siteIcon,
  },
};

export const viewport = { width: 'device-width', initialScale: 1 };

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
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
