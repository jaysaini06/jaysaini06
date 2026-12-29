import { library } from "@/content/publications";
import { origin } from "@/lib/seo";
import { projects } from "@/content/profile";
export default function sitemap() {
  return origin
    ? [
        "/",
        "/about",
        "/beyond",
        "/education",
        "/writing",
        ...library.map((p) => "/writing/" + p.slug),
        "/experience",
        "/contact",
        "/projects",
        ...projects.map((p) => "/projects/" + p.slug),
      ].map((path) => ({ url: origin + path }))
    : [];
}
