import { PHASE_DEVELOPMENT_SERVER } from "next/constants.js";

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    // Instagram-beelden komen van de Behold-feed. Door de host hier toe te
    // staan gaan ze door de Next-optimizer (AVIF/WebP + resize op maat van de
    // slide) in plaats van als originele JPEG's van ~150 KB per stuk.
    remotePatterns: [
      { protocol: "https", hostname: "behold.pictures" },
      { protocol: "https", hostname: "*.behold.pictures" },
    ],
    // Next cachet geoptimaliseerde afbeeldingen standaard maar 60 seconden —
    // terugkerende bezoekers halen dan elk beeld opnieuw op. 30 dagen vangt
    // vrijwel alle herhaalbezoeken. Bewust geen jaar: wordt een foto ooit onder
    // dezelfde bestandsnaam vervangen, dan blijft de oude niet eindeloos hangen.
    minimumCacheTTL: 2592000,
  },
  // Bespaart een paar honderd bytes per response en scheelt een render-stap.
  poweredByHeader: false,
  async headers() {
    // CSP wordt afgedwongen. 'unsafe-eval' is alleen voor `next dev` nodig.
    const isDev = process.env.NODE_ENV !== "production";
    const csp = [
      "default-src 'self'",
      `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} https://www.googletagmanager.com`,
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob: https://*.google-analytics.com https://*.googletagmanager.com",
      "font-src 'self' data:",
      "media-src 'self'",
      "connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com",
      "frame-src https://calendly.com https://assets.calendly.com",
      "frame-ancestors 'none'",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "upgrade-insecure-requests",
    ].join("; ");
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          { key: "Content-Security-Policy", value: csp },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
        ],
      },
      {
        // Bestanden uit public/images die direct (zonder de Next-optimizer) worden
        // geladen: logo en merklogo's. Standaard is dat max-age=0, waardoor elke
        // terugkerende bezoeker ze allemaal opnieuw moet controleren. Een week vers
        // plus een maand stale-while-revalidate; zelfde afweging als minimumCacheTTL
        // hierboven: niet "immutable", want de bestandsnamen bevatten geen hash.
        source: "/images/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=2592000" },
        ],
      },
    ];
  },
  async redirects() {
    return [{ source: "/plans", destination: "/pakketten", permanent: true }];
  },
};

export default (phase) => ({
  ...nextConfig,
  // Een productiebuild mag de bestanden van een lopende ontwikkelsessie niet overschrijven.
  distDir: phase === PHASE_DEVELOPMENT_SERVER ? ".next-dev" : ".next",
});
