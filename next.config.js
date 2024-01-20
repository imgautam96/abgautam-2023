/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
  optimizeFonts: false,
  crossOrigin: "anonymous",
  distDir: "out",
};

module.exports = nextConfig;
