import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  serverExternalPackages: ["typeorm", "mysql2"],

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.pexels.com",
        port: "",
        pathname: "/photos/**",
      },

      {
        protocol: "https",
        hostname: "picsum.photos",
        port: "",
      },
{
        protocol: "https",
        hostname: "images.unsplash.com",
        port: "",
      },

    ],
  },
};

export default nextConfig;
