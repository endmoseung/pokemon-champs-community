import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // 포켓몬 공식 아트워크 CDN (직접 호스팅 X, 링크만)
    remotePatterns: [
      {
        protocol: "https",
        hostname: "raw.githubusercontent.com",
        pathname: "/PokeAPI/sprites/**",
      },
    ],
  },
};

export default nextConfig;
