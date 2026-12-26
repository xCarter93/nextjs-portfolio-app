import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "avatars.githubusercontent.com" },
    ],
  },
  async redirects() {
    return [
      {
        source: "/projects/:category(next|react|node)",
        destination: "/projects",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
