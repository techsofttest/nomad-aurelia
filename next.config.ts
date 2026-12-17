import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  compress: true,
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 86400,
    dangerouslyAllowLocalIP: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "www.techsoftwebsolutions.com",
        pathname: "/techsoft/demo/nomad/public/uploads/**",
      },
      {
        protocol: "http",
        hostname: "127.0.0.1",
        port: "8000",
        pathname: "/upload/**",
      },
      {
        protocol: "https",
        hostname: "**",
        pathname: "/techsoft/demo/nomad/public/upload/**",
      },
      {
        protocol: "https",
        hostname: "admin.nomadaurelia.com",
        pathname: "/upload/**",
      },{
        protocol: "https",
        hostname: "**",
        pathname: "/upload/**",
      },
    ],
    qualities: [25, 50, 75, 80, 100],
  },

  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
