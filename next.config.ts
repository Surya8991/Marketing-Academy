/**
 * next.config.ts: Next.js 16 configuration.
 *
 * AGENTS: Rule 10, remark/rehype plugins MUST use the string/tuple format
 * (["plugin-name", {}]), NOT the imported function form (remarkGfm).
 * The function form breaks @next/mdx in this version.
 *
 * MDX: all .md and .mdx files under src/content/ are processed as React components.
 * Global components (Callout, Mermaid, ResourceList, Quiz, DiagramBlock) are
 * registered in mdx-components.tsx at the project root; Next.js picks it up
 * automatically; never import it.
 */

import type { NextConfig } from "next";
import createMDX from "@next/mdx";
import withBundleAnalyzer from "@next/bundle-analyzer";

const nextConfig: NextConfig = {
  // Treat .md and .mdx files as page routes / importable components
  pageExtensions: ["ts", "tsx", "js", "jsx", "md", "mdx"],

  // Trim serverless Function bundle size: stop Next's file tracer from pulling
  // build-only toolchain packages into every function bundle. None are needed at
  // runtime, so excluding them lowers Vercel Functions Storage. Safe list only —
  // do NOT add "@swc/helpers" here (that IS a runtime dependency).
  outputFileTracingExcludes: {
    // Static lesson pages check for the MP3 at build time. Serve it once from
    // public/ without copying the entire audio library into the server bundle.
    "/learn/**": ["public/audio/lessons/**/*.mp3"],
    "*": [
      "node_modules/typescript/**",
      "node_modules/@swc/core/**",
      "node_modules/@swc/core-*/**",
      "node_modules/esbuild/**",
      "node_modules/@esbuild/**",
      "node_modules/terser/**",
      "node_modules/@next/bundle-analyzer/**",
    ],
  },

  // Vercel's free plan caps Image Optimization Transformations at 5,000/month; this site's
  // only next/image usage is YouTube thumbnails in LessonResourcesClient.tsx, and unique
  // videos x responsive size/quality variants exceeded that cap. `unoptimized: true` makes
  // next/image serve the original source file directly (still gets lazy-loading, layout
  // shift prevention, etc.) instead of routing through Vercel's paid optimization API, so
  // transformation usage drops to zero at the cost of no on-the-fly resizing/compression.
  // remotePatterns kept for documentation even though it's a no-op once unoptimized.
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "img.youtube.com", pathname: "/vi/**" },
    ],
  },

  /**
   * Security headers applied to every response. This is the only place they
   * are set: a `headers` block in vercel.json overrides this one on Vercel,
   * and the two copies drifted apart (AGENTS.md Rule 102).
   *
   * CSP notes:
   *   - 'unsafe-inline' + 'unsafe-eval' are required by Next.js App Router (inline
   *     hydration scripts) and Mermaid (runtime code generation). Cannot be removed.
   *   - frame-ancestors 'none' prevents clickjacking (equivalent to X-Frame-Options DENY,
   *     but CSP takes precedence in modern browsers; both are set for compatibility).
   *
   * If you add a new third-party script, update script-src here.
   */
  async headers() {
    return [
      {
        source: "/(.*)", // applies to every route
        headers: [
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
          // Prevent this site from being embedded in an iframe (clickjacking protection)
          { key: "X-Frame-Options", value: "DENY" },
          // Stop browsers from MIME-sniffing responses away from the declared content-type
          { key: "X-Content-Type-Options", value: "nosniff" },
          // Only send full referrer to same origin; send origin-only to cross-origin HTTPS
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          // Disable browser features this site doesn't use
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              // 'unsafe-inline' needed for Next.js inline scripts; 'unsafe-eval' needed for Mermaid; GA4 loads gtag.js
              "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com",
              // Tailwind v4 generates inline <style> tags at runtime
              "style-src 'self' 'unsafe-inline'",
              // data: for base64 images, blob: for Mermaid SVG blobs, https: for any CDN image
              "img-src 'self' data: https: blob:",
              "font-src 'self' data:",
              // Google Analytics collects over several hosts
              "connect-src 'self' https:",
              "frame-src 'none'",
              "object-src 'none'",
              "base-uri 'self'",
              // Service worker scope
              "worker-src 'self'",
              // Stronger clickjacking block (CSP version of X-Frame-Options DENY)
              "frame-ancestors 'none'",
            ].join("; "),
          },
        ],
      },
      {
        // Narration/blog audio is immutable content. Long-cache it so repeat plays
        // are served from the CDN instead of re-fetching from origin (Fast Origin
        // Transfer). A changed clip ships under a new path, so `immutable` is safe.
        source: "/audio/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
    ];
  },
};

const withMDX = createMDX({
  extension: /\.(md|mdx)$/,
  options: {
    // Rule 10: string tuple format required; function form breaks @next/mdx
    remarkPlugins: [["remark-gfm", {}]],
    rehypePlugins: [
      ["rehype-slug", {}],                                    // adds id="" to headings
      ["rehype-autolink-headings", { behavior: "wrap" }],    // wraps headings in anchor tags
      // Rule 10 tuple format. Only matches links with a protocol/host (external),
      // never the relative /learn/ /glossary/ internal links, so external links
      // open in a new tab with rel=noopener noreferrer sitewide (IMPROVEMENT_PLAN
      // #22). No `nofollow`: outbound links to authoritative sources are an
      // editorial E-E-A-T signal we want to pass, not suppress.
      ["rehype-external-links", { target: "_blank", rel: ["noopener", "noreferrer"] }],
    ],
  },
});

// Stage 3.6: bundle analyzer — run with ANALYZE=true to visualize chunk sizes
const withAnalyzer = withBundleAnalyzer({ enabled: process.env.ANALYZE === "true" });

export default withAnalyzer(withMDX(nextConfig));
