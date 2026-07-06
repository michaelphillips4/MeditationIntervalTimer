import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      workbox: {
        // Only match build output files, not public assets
        globPatterns: ["**/*.{js,css,html}"],
        // Clean up outdated caches
        cleanupOutdatedCaches: true,
        skipWaiting: true,
        clientsClaim: true,
      },
      // Cache static assets from public folder
      includeAssets: [
        "**/*.png",
        "**/*.jpg",
        "**/*.jpeg",
        "**/*.svg",
        "**/*.ico",
        "**/*.mp3",
        "**/*.webmanifest"
      ],
      manifest: {
        theme_color: "#f7f7f8",
        background_color: "#f7f7f8",
        display: "standalone",
        scope: "/",
        start_url: "/",
        short_name: "Meditation Timer",
        description: "A meditation Interval Timer",
        name: "Meditation Interval Timer",
        icons: [
          {
            src: "/images/favicon-32x32.png",
            sizes: "32x32",
            type: "image/png",
          },
          {
            src: "/images/favicon-16x16.png",
            sizes: "16x16",
            type: "image/png",
          },
          {
            src: "/images/android-chrome-192x192.png",
            sizes: "192x192",
            type: "image/png",
          },
          {
            src: "/images/android-chrome-512x512.png",
            sizes: "512x512",
            type: "image/png",
          },
        ],
      },
      registerType: "autoUpdate",
      devOptions: {
        enabled: true,
        type: "module",
      },
    }),
  ],
});
