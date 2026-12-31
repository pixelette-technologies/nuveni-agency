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
  "img-src 'self' data: https: blob:",
  "media-src 'self'",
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
      { source: "/services/lead_genration", destination: "/services/lead_generation", permanent: true },
      { source: "/services/social-media-marketing", destination: "/services/social_media_marketing", permanent: true },
      { source: "/services/email-marketing", destination: "/services/email_marketing", permanent: true },
      { source: "/services/seo-and-content-marketing", destination: "/services/seo_and_content_marketing", permanent: true },
      { source: "/services/influencer-marketing", destination: "/services/influencer_marketing", permanent: true },
      { source: "/services/ads-ppc", destination: "/services/ads_ppc", permanent: true },
      { source: "/services/lead-generation", destination: "/services/lead_generation", permanent: true },
      { source: "/services/marketing-analytics", destination: "/services/marketing_analytics_and_reporting", permanent: true },
      // Unknown service URLs without a file extension collapse to the hub.
      // Restored specialist slugs are excluded. Asset paths with an extension
      // stay on /public/services.
      {
        source:
          "/services/:path((?!(?:influencer_marketing|social_media_marketing|seo_and_content_marketing|ads_ppc|lead_generation|pr|email_marketing|marketing_analytics_and_reporting)$)(?!.*\\.).+)",
        destination: "/services",
        permanent: true
      },
      { source: "/social-value", destination: "/", permanent: true },
      { source: "/results", destination: "/work", permanent: true },
      { source: "/results/:slug", destination: "/work", permanent: true },
      { source: "/results/:slug/:rest*", destination: "/work", permanent: true },
      { source: "/specialisms/:slug", destination: "/services", permanent: true }
    ];
  }
};

export default nextConfig;
