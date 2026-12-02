import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Dev only: the dev server refuses its internal /_next requests (HMR, etc.) from any
  // host except localhost. This IP (Tailscale/LAN) is how we open the app from another device.
  allowedDevOrigins: ["100.84.231.83"],
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // Barbershop photos (from the seed) are hosted on UploadThing
    remotePatterns: [new URL("https://utfs.io/**")],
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
