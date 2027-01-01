import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // A stray package-lock.json in the parent directory makes Turbopack guess the
  // wrong workspace root. Pin it to this project.
  turbopack: { root: __dirname },
  // The app is hosted on the client's own VPS behind Caddy rather than on
  // Vercel, so build a self-contained server bundle from day one.
  output: "standalone",
  // Cache headers belong here rather than in Caddy: Next serves these routes,
  // so its own header wins any tug-of-war with the reverse proxy. Setting them
  // proactively also means no CDN purge is ever needed to fix a stale asset.
  async headers() {
    return [
      {
        // Photography is content-addressed by filename; a new photo gets a new
        // name, so a year is safe.
        source: "/images/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      {
        source: "/brand/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=2592000" },
        ],
      },
    ];
  },
  images: {
    // Required from Next 16: unlisted qualities are rejected by the optimizer.
    qualities: [70, 82],
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
