/** @type {import('next').NextConfig} */

const nextConfig = {
  //  productionBrowserSourceMaps: true,

  eslint: {
    ignoreDuringBuilds: true,
  },
  i18n: {
    locales: ["en", "de"],
    defaultLocale: "en",
  },
  images: {
    domains: ["localhost", "100.29.116.64"],
  },
};

module.exports = nextConfig;
