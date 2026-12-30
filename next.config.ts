import type { NextConfig } from "next";
import { APPS } from "./src/config/apps";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  cacheLife: {
    releases: {
      stale: 300,
      revalidate: 300,
      expire: 3600,
    },
  },
  async redirects() {
    return [
      {
        // Frühere Update-Adressen (/?app=anipulse&update=1) auf die Einzelansicht
        source: "/",
        has: [
          {
            type: "query",
            key: "app",
            value: `(?<id>${APPS.map((app) => app.id).join("|")})`,
          },
        ],
        destination: "/app/:id",
        permanent: false,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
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
