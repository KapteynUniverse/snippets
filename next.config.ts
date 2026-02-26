import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      new URL("https://picsum.photos/id/**/**/**"),
      new URL("https://madcss.com/avatars/color/adam-argyle.png"),
    ],
  },
};

export default nextConfig;
