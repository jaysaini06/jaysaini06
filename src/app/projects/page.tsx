import { meta } from "@/lib/seo";
import { Gallery } from "@/components/Interactive";

export const metadata = meta(
  "/projects",
  "Projects",
  "Explore Jay’s software engineering and product work, including Augment.",
);
export default function Projects() {
  return (
    <section className="wrap pad exhibition">
      <small>Index / Design & development</small>
      <h1>
        Project <em>gallery.</em>
      </h1>
      <p className="lead">
        Explore community resources, concurrent bookings, distributed auctions
        and the design of this portfolio.
      </p>
      <Gallery />
    </section>
  );
}
