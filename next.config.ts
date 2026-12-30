import type { NextConfig } from "next";

const contentSecurityPolicy = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'self'",
  "form-action 'self'",
  `script-src 'self' 'unsafe-inline'${process.env.NODE_ENV !== "production" ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "font-src 'self' data:",
  "img-src 'self' data: https:",
  "connect-src 'self'",
  "upgrade-insecure-requests"
].join("; ");

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-DNS-Prefetch-Control", value: "on" },
          { key: "Content-Security-Policy", value: contentSecurityPolicy },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
          { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" }
        ]
      }
    ];
  },
  async redirects() {
    return [
      { source: "/aboutus", destination: "/about", permanent: true },
      { source: "/contactus", destination: "/contact", permanent: true },
      { source: "/industries", destination: "/sectors", permanent: true },
      { source: "/industries/:slug", destination: "/sectors", permanent: true },
      { source: "/industries/:slug/:rest*", destination: "/sectors", permanent: true },
      { source: "/blog-list", destination: "/", permanent: true },
      { source: "/insights", destination: "/", permanent: true },
      { source: "/insights/:slug", destination: "/", permanent: true },
      { source: "/insights/:slug/:rest*", destination: "/", permanent: true },
      { source: "/blog/:slug", destination: "/", permanent: true },
      { source: "/public-sector", destination: "/sectors", permanent: true },
      { source: "/public-sector/:slug", destination: "/sectors", permanent: true },
      { source: "/public-sector/:slug/:rest*", destination: "/sectors", permanent: true },
      // Retired service pages still 308 to /services. Paths with a file
      // extension are public assets under /public/services and must not match:
      // redirects run before the filesystem, including /public.
      { source: "/services/:path((?!.*\\.).+)", destination: "/services", permanent: true },
      { source: "/strategy-positioning", destination: "/services", permanent: true },
      { source: "/social-value", destination: "/", permanent: true },
      { source: "/results", destination: "/work", permanent: true },
      { source: "/results/:slug", destination: "/work", permanent: true },
      { source: "/results/:slug/:rest*", destination: "/work", permanent: true },
      { source: "/specialisms/:slug", destination: "/services", permanent: true }
    ];
  }
};

export default nextConfig;
