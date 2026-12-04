import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

const strictCsp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "connect-src 'self'",
  "frame-src 'self'",
  "frame-ancestors 'self'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

const labCsp =
  "default-src * data: blob: 'unsafe-inline' 'unsafe-eval';";

const securityHeaders = [
  { key: "X-DNS-Prefetch-Control", value: "on" },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
];

const nextConfig: NextConfig = {
  outputFileTracingIncludes: {
    "/**": ["./lib/fonts/**/*"],
    "/opengraph-image": [
      "./public/images/og/clouds.png",
      "./public/favicon.svg",
    ],
    "/**/opengraph-image": [
      "./public/images/og/clouds.png",
      "./public/favicon.svg",
    ],
  },
  images: {
    formats: ["image/avif", "image/webp"],
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  experimental: {
    agentUpgrade: "security",
    optimizePackageImports: [
      "lucide-react",
      "react-icons",
      "motion",
      "radix-ui",
    ],
  },
  async headers() {
    const staticAssetCache = [
      {
        key: "Cache-Control",
        value: "public, max-age=604800, stale-while-revalidate=2592000",
      },
    ];
    return [
      {
        source: "/lab",
        headers: [
          { key: "Content-Security-Policy", value: labCsp },
        ],
      },
      {
        source: "/lab/:path*",
        headers: [
          { key: "Content-Security-Policy", value: labCsp },
        ],
      },
      {
        source: "/",
        headers: [
          { key: "Content-Security-Policy", value: strictCsp },
        ],
      },
      {
        source: "/resume",
        headers: [
          { key: "Content-Security-Policy", value: strictCsp },
        ],
      },
      {
        source: "/project/:path*",
        headers: [
          { key: "Content-Security-Policy", value: strictCsp },
        ],
      },
      {
        source: "/opengraph-image",
        headers: [
          { key: "Content-Security-Policy", value: strictCsp },
        ],
      },
      {
        source: "/:path*",
        headers: securityHeaders,
      },
      {
        source: "/icons/:path*",
        headers: staticAssetCache,
      },
      {
        source: "/images/:path*",
        headers: staticAssetCache,
      },
      {
        source: "/projects/:path*",
        headers: staticAssetCache,
      },
    ];
  },
};

export default nextConfig;
