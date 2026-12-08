import os from 'node:os';

/** عناوين IPv4 على الشبكة المحلية (لاختبار الموبايل على نفس الـ Wi‑Fi) */
function lanIpv4Hostnames() {
  const hosts = new Set();
  for (const list of Object.values(os.networkInterfaces())) {
    for (const iface of list ?? []) {
      if (iface.family === 'IPv4' && !iface.internal) {
        hosts.add(iface.address);
      }
    }
  }
  return [...hosts];
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false, // the scroll/animation engine mounts once, outside React
  allowedDevOrigins: [
    '127.0.0.1',
    'localhost',
    ...lanIpv4Hostnames(),
    '192.168.*.*',
    '10.*.*.*',
  ],
  /* ملفات public لا تُكاش افتراضيا (max-age=0)، فتُعاد من الشبكة في كل زيارة. أسماؤها ثابتة، فنكاشها 30 يوما. */
  /* /QR (بحروف كبيرة) يفتح نفس صفحة /qr */
  async rewrites() {
    return [{ source: '/QR', destination: '/qr' }];
  },
  async headers() {
    return [
      /* بطاقة الاتصال: نوع MIME صحيح ليفتح iOS/Android شاشة «حفظ جهة اتصال» مباشرة، وبلا كاش ليصل أي تعديل */
      {
        source: '/masar-aja.vcf',
        headers: [
          { key: 'Content-Type', value: 'text/vcard; charset=utf-8' },
          { key: 'Content-Disposition', value: 'inline; filename="Masar-Aja.vcf"' },
          { key: 'Cache-Control', value: 'no-cache' },
        ],
      },
      {
        source: '/assets/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=2592000' }],
      },
    ];
  },
};

export default nextConfig;