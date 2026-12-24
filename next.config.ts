import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  serverExternalPackages: ["typeorm", "pg"],

  experimental: {
    // TypeORM identifies entities by class name at runtime (metadata.targetName,
    // used by its insert/update ordering). The webpack server minifier renames
    // classes, which can give two entities the same name ("Cyclic dependency")
    // and breaks name-based lookups. Keep server class names stable.
    serverMinification: false,
  },

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.pexels.com",
        pathname: "/photos/**",
        port: "",
      },

      {
        protocol: "https",
        hostname: "picsum.photos",
        pathname: "/seed/**",
        port: "",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/photo*",
        port: "",
      },
    ],
  },
};

export default nextConfig;
