import Link from "next/link";
import { library, type Entry } from "@/content/publications";
import { CTA } from "./Shared";
export function ResearchArt() {
  return (
    <svg className="researchArt" viewBox="-180 -160 360 320" aria-hidden>
      {Array.from({ length: 44 }, (_, i) => (
        <rect
          key={i}
          x="-96"
          y="-96"
          width="192"
          height="192"
          rx="32"
          transform={`rotate(${i * 2.8}) scale(${1.22 - i * 0.022})`}
          stroke="currentColor"
          fill="none"
        />
      ))}
    </svg>
  );
}
export function Feature({ item: p }: { item: Entry }) {
  return (
    <article className="researchFeature">
      <div>
        <small>Featured research / {p.course} · Academic draft</small>
        <h2>
          <Link href={"/writing/" + p.slug}>{p.title}</Link>
        </h2>
        <p>{p.abstract}</p>
        <CTA href={"/writing/" + p.slug}>Read the report</CTA>
      </div>
      <ResearchArt />
    </article>
  );
}
export function LibraryPreview() {
  return (
    <section className="dark">
      <div className="wrap pad journal">

        <Feature item={library[0]} />
        {library.slice(1, 3).map((p) => (
          <Link key={p.slug} className="lineItem" href={"/writing/" + p.slug}>
            {p.title} ↗
          </Link>
        ))}
        <CTA href="/writing">All writing & research</CTA>
      </div>
    </section>
  );
}
