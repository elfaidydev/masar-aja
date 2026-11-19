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
  async headers() {
    return [
      {
        source: '/assets/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=2592000' }],
      },
    ];
  },
};

export default nextConfig;