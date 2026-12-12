import type { NextConfig } from "next";

// Security headers for every route, independent of the host. A Content-Security-
// Policy is not set yet: Next's inline bootstrap needs nonces, and a policy with
// 'unsafe-inline' would only look strict. Add it together with the analytics tool.
const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
];

// GitHub Pages build (STATIC_EXPORT=1): plain files under /AVRA, no server, so no headers() and no server action.
const staticExport = process.env.STATIC_EXPORT === "1";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  // Cache Components (PPR) cannot be combined with output: export.
  ...(staticExport ? {} : { cacheComponents: true, partialPrefetching: true }),
  poweredByHeader: false,
  ...(staticExport
    ? { output: "export" as const, trailingSlash: true, basePath, images: { unoptimized: true } }
    : {
        async headers() {
          return [{ source: "/:path*", headers: securityHeaders }];
        },
      }),
  turbopack: {
    ...(staticExport ? { resolveAlias: { "@/app/contacto/actions": "./lib/lead-action-static.ts" } } : {}),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
