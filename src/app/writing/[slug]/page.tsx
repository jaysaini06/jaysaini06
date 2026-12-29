import { meta, Schema, person } from "@/lib/seo";
import report from "@/content/apple-report.json";
import { library } from "@/content/publications";
import editions from "@/content/editions.json";
import { Progress, Slides } from "@/components/Progress";
import { ResearchArt } from "@/components/Library";
import { CTA } from "@/components/Shared";
import { notFound } from "next/navigation";
import Link from "next/link";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return library.map(({ slug }) => ({ slug }));
}
async function find({ params }: Props) {
  const { slug } = await params;
  return library.find((p) => p.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const p = await find(props);
  return meta("/writing/" + p.slug, p.title, p.abstract);
}
export default async function Publication(props: Props) {
  const p = await find(props),
    work = p.href && p.edition ? editions.works[p.edition] : null;
  const draft = p.status === "Academic draft" && p.href;
  const refs =
    work?.body.findIndex((para) =>
      /^Works Cited/.test(para.map((r) => r[0]).join("")),
    ) ?? -1;
  return (
    <article className="wrap pad paper">
      <Schema
        items={[
          {
            "@type":
              p.category === "Creative Writing" ? "CreativeWork" : "Article",
            headline: p.title,
            name: p.title,
            author: person,
            description: p.abstract,
            creativeWorkStatus: p.status,
            genre: p.type,
          },
        ]}
      />
      <Progress />
      <Link href="/writing">← Writing & research</Link>
      <div className={p.featured ? "cover" : ""}>
        <div>
          <small>
            {p.category} / {p.course}
          </small>
          <h1>{p.title}</h1>
          <p>
            {[
              p.author,
              p.type,
              p.date,
              p.minutes + " min " + (work || draft ? "read" : "overview"),
            ]
              .filter(Boolean)
              .join(" · ")}
          </p>
        </div>
        {p.featured && <ResearchArt />}
      </div>
      <div className="prose">
        {p.featured && (
          <aside>
            Independent coursework at Purdue University. Apple did not
            commission or endorse this analysis. The recommendations are
            proposals.{" "}
            {draft && (
              <>
                <strong>Academic draft.</strong> Citation details remain under
                review.
              </>
            )}
          </aside>
        )}
        {p.original && <small>Original title · {p.original}</small>}
        {(!work || p.category !== "Creative Writing") && (
          <p className="abstract">{p.abstract}</p>
        )}
        {draft && (
          <div className="actions">
            <a href="#text">Read full report ↓</a>
            <a href="#references">References</a>
            <a
              download
              aria-label={"Download proofread PDF ↓ — " + p.title}
              href={p.href}
            >
              Download proofread PDF ↓
            </a>
          </div>
        )}
        {draft && (
          <details className="report-summary">
            <summary>Research overview</summary>
            {Object.entries(p.sections ?? {}).map(([heading, text]) => (
              <section key={heading}>
                <h2>{heading}</h2>
                <p>{text}</p>
              </section>
            ))}
          </details>
        )}
        {draft && (
          <>
            <div className="contents">
              <small>Report contents</small>
              {report.map(({ title }, i) => (
                <a
                  href={
                    "#" +
                    (title === "References" ? "references" : "chapter-" + i)
                  }
                  key={title}
                >
                  {title}
                </a>
              ))}
            </div>
            <div id="text">
              {report.map(({ title, paragraphs }, i) => (
                <section
                  key={title}
                  id={title === "References" ? "references" : "chapter-" + i}
                >
                  <h2>{title}</h2>
                  {paragraphs.map((text, j) => (
                    <p
                      key={j}
                      className={title === "References" ? "reference" : ""}
                    >
                      {text}
                    </p>
                  ))}
                </section>
              ))}
            </div>
            <aside>
              The reader aligns the Apple (2024) and European Union (2016)
              citations with the bibliography. The downloadable PDF retains the
              original labels.
            </aside>
          </>
        )}
        {!draft && p.sections && (
          <>
            <div className="contents">
              <small>In this overview</small>
              {Object.keys(p.sections).map((h, i) => (
                <a key={h} href={"#part-" + i}>
                  {h}
                </a>
              ))}
            </div>
            {Object.entries(p.sections).map(([h, b], i) => (
              <section key={h} id={"part-" + i}>
                <h2>{h}</h2>
                <p>{b}</p>
              </section>
            ))}
          </>
        )}
        {work && (
          <>
            <div className="actions">
              <a href="#text">Read online ↓</a>
              {refs >= 0 && <a href="#references">Works cited</a>}
              {p.slides && <a href="#slides">Presentation</a>}
              <a
                download
                aria-label={"Download PDF ↓ — " + p.title}
                href={p.href}
              >
                Download PDF ↓
              </a>
            </div>
            <section id="text">
              {work.body.map((para, i) =>
                i === refs ? (
                  <h2 id="references" key={i}>
                    Works Cited
                  </h2>
                ) : (
                  <p
                    key={i}
                    className={refs >= 0 && i > refs ? "reference" : ""}
                  >
                    {para.map(([t, italic], j) =>
                      italic ? <i key={j}>{t}</i> : t,
                    )}
                  </p>
                ),
              )}
            </section>
          </>
        )}
        {p.slides && work && <Slides pages={editions.slides} />}
        {p.category === "Creative Writing" && <aside>{p.abstract}</aside>}
        <small>{p.tags.join(" · ")}</small>
        <div className="actions">
          <CTA href="/education#courses">Related coursework</CTA>
          <Link href="/writing">All writing ↗</Link>
        </div>
      </div>
    </article>
  );
}
