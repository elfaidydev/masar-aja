/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false, // the scroll/animation engine mounts once, outside React
  allowedDevOrigins: ['127.0.0.1', 'localhost'],
};

export default nextConfig;
