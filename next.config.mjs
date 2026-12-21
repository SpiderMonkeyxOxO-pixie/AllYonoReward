import { fileURLToPath } from "url";
import path from "path";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    formats: ["image/webp"],
    // Site images (icons, logo, hero, blog covers) are essentially static —
    // long cache lifetime avoids Next's 60s default, which Lighthouse flags
    // as an inefficient cache lifetime on repeat views.
    minimumCacheTTL: 31536000,
  },
  turbopack: {
    root: __dirname,
  },
  async headers() {
    return [
      {
        // Static assets served directly from /public (not through the image
        // optimizer) — same reasoning as minimumCacheTTL above.
        source: "/images/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      {
        // Content-hashed build output (JS chunks, fonts) — safe to cache for
        // a year since the filename changes on every new build. Without this,
        // these were falling back to a 4-hour default, which Lighthouse flags
        // as an inefficient cache lifetime.
        source: "/_next/static/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
  async redirects() {
    return [
      {
        // Direct entity-ownership conflict with AllYonoArcade.com, which this
        // portfolio also owns and is the confirmed Yono Arcade specialist —
        // per the governance spec's §2.2 cross-domain finding (2026-11-07).
        source: "/games/yono-arcade",
        destination: "https://allyonoarcade.com/",
        permanent: true,
      },
      {
        // Spin Dost go-live: the countdown post (live since 27 Nov) is
        // superseded by the go-live post at a new slug. Redirect preserves
        // whatever indexation/impression history the old URL picked up
        // instead of letting it 404.
        source: "/blog/spin-dost-countdown",
        destination: "/blog/spin-dost-is-live",
        permanent: true,
      },
      {
        // KKK Rummy go-live (21 Dec 2026): the 16 Dec countdown post is
        // replaced by the launch post at a new slug; keep the old URL's
        // history instead of letting it 404.
        source: "/blog/kkk-rummy-countdown",
        destination: "/blog/kkk-rummy-is-live",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
