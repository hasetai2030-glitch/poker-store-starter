/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // ← 静的書き出しの設定
  reactStrictMode: false,
  experimental: {
    serverActions: { allowedOrigins: ['*'] }
  }
};

module.exports = nextConfig;
