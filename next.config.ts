// next.config.ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**', // Cho phép TẤT CẢ các domain sử dụng HTTPS
      },
      {
        protocol: 'http',
        hostname: '**', // Cho phép TẤT CẢ các domain sử dụng HTTP
      },
    ],
  },
  experimental: {
    serverActions: {
      bodySizeLimit: '10mb', // Bạn có thể chỉnh thành 20mb, 50mb tùy vào độ lớn file nhạc
    },
  },
};

export default nextConfig;