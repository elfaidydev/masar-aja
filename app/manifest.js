/* PWA manifest: يحسّن أيقونة الموقع على الجوال وإشارات الجودة */
export default function manifest() {
  return {
    name: 'مسار أجا — وكالة تسويق متكاملة',
    short_name: 'مسار أجا',
    description: 'وكالة تسويق متكاملة في حائل. نرسم المسار، ونصنع الأثر.',
    lang: 'ar',
    dir: 'rtl',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#18ada9',
    icons: [
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
      { src: '/icons/icon-512-maskable.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
}
