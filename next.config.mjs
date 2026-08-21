/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    webpackBuildWorker: false,
  },
  webpack: (config, { dev }) => {
    // Disable disk cache in dev — prevents ENOSPC crashes on low-disk machines.
    // In production (Vercel) the cache is written to /tmp which has plenty of space.
    if (dev) {
      config.cache = false;
    }
    config.optimization.splitChunks = {
      ...config.optimization.splitChunks,
      maxSize: 200000,
    };
    return config;
  },
};

export default nextConfig;
