import { isIP } from "node:net";
function productionOrigin() {
  if (
    process.env.NODE_ENV !== "production" ||
    process.env.ENABLE_INDEXING !== "true" ||
    !process.env.SITE_URL ||
    (process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production")
  )
    return "";
  const url = new URL(process.env.SITE_URL);
  if (
    url.protocol !== "https:" ||
    !url.hostname.includes(".") ||
    isIP(url.hostname) ||
    url.hostname.endsWith(".localhost") ||
    url.hostname.endsWith(".local") ||
    url.origin + "/" !== url.href
  )
    throw Error("SITE_URL must be an approved public HTTPS origin");
  return url.origin;
}
const origin = productionOrigin();
export default {
  poweredByHeader: false,
  devIndicators: false,
  env: { PORTFOLIO_ORIGIN: origin },
  outputFileTracingIncludes: { "/resumes/*": ["./approved-resumes/*.pdf"] },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          {
            key: "Content-Security-Policy",
            value:
              "base-uri 'self'; object-src 'none'; frame-ancestors 'none'; form-action 'self'; frame-src 'none'",
          },
          ...(!origin
            ? [{ key: "X-Robots-Tag", value: "noindex, nofollow" }]
            : []),
        ],
      },
    ];
  },
};
