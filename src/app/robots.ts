import { origin } from "@/lib/seo";
export default function robots() {
  return {
    rules: origin
      ? { userAgent: "*", allow: "/", disallow: ["/resumes/"] }
      : { userAgent: "*", disallow: "/" },
    sitemap: origin ? origin + "/sitemap.xml" : undefined,
  };
}
