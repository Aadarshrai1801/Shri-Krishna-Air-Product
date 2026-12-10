import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Photos live in /public/images and are resized per device by Next.js.
    formats: ["image/webp"],
    // Capped at 1920 px (default goes up to 3840) so full-width photos stay light.
    deviceSizes: [640, 828, 1080, 1280, 1600, 1920],
  },
};

export default nextConfig;
