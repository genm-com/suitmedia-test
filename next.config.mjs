/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "assets.suitdev.com" },
      { protocol: "https", hostname: "suitmedia.static-assets.id" },
      { protocol: "https", hostname: "suitmedia-backend.suitdev.com" },
    ],
  },
};

export default nextConfig;
