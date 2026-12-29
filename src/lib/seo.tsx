import "server-only";
import type { Metadata } from "next";
import { profile } from "@/content/profile";
export const origin = process.env.PORTFOLIO_ORIGIN || "";
const art: Record<string, string> = {
  "/": "home",
  "/projects": "projects",
  "/projects/augment": "augment",
  "/writing": "writing",
  "/writing/data-ai-governance": "governance",
  "/beyond": "beyond",
};
export function meta(
  path: string,
  title: string,
  description: string,
): Metadata {
  const url = origin ? origin + path : undefined;
  const card = art[path] ?? art["/" + path.split("/")[1]] ?? "home";
  const image = origin + "/social/" + card + ".png";
  const label = path === "/" ? title : title + " | Jay Saini";
  return {
    title: path === "/" ? { absolute: title } : title,
    description,
    alternates: url ? { canonical: url } : undefined,
    robots: { index: !!origin, follow: !!origin },
    openGraph: {
      title: label,
      description,
      url,
      type: path.startsWith("/writing/") ? "article" : "website",
      siteName: "Jay Saini",
      images: origin
        ? [{ url: image, width: 1200, height: 630, alt: label }]
        : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: label,
      description,
      images: origin ? [image] : undefined,
    },
    other: origin
      ? {}
      : {
          "og:image": image,
          "twitter:image": image,
          "og:image:alt": label,
          "twitter:image:alt": label,
        },
  };
}
export const person = {
  "@type": "Person",
  name: profile.name,
  sameAs: [profile.links.GitHub, profile.links.LinkedIn],
  url: origin || undefined,
};
export function Schema({ items }: { items: object[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": items,
        }).replace(/</g, "\\u003c"),
      }}
    />
  );
}
