import { meta, Schema, person } from "@/lib/seo";
import { Selector, Perspectives, Downloads } from "@/components/Emphasis";
import { Flow, Preview } from "@/components/Figures";
import { projects } from "@/content/profile";
import { notFound } from "next/navigation";
import { Tags, CTA } from "@/components/Shared";
import Image from "next/image";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}
async function project({ params }: Props) {
  const { slug } = await params;
  return projects.find((p) => p.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const p = await project(props);
  return meta("/projects/" + p.slug, p.title, p.summary);
}
export default async function Study(props: Props) {
  const p = await project(props);
  return (
    <div className="wrap pad case">
      <Schema
        items={[
          {
            "@type": "CreativeWork",
            name: p.title,
            description: p.summary,
            contributor: person,
            creativeWorkStatus: p.status,
          },
        ]}
      />
      <div className="bio">
        <div>
          <small>Case study / {p.status}</small>
          <h1 className={p.title.length > 22 ? "longTitle" : ""}>{p.title}</h1>
          <p>
            {p.role}
            {p.dates && " · " + p.dates}
          </p>
          <p className="lead">{p.summary}</p>
        </div>
        <div className="poster">
          <Preview project={p} />
        </div>
      </div>
      {p.diagram && (
        <Flow
          steps={p.diagram}
          label={
            p.planned ? "Proposed architecture" : "Conceptual architecture"
          }
        />
      )}
      {p.screenshots?.slice(1).map((s) => (
        <Image key={s.src} {...s} alt={s.alt} />
      ))}
      <div className="split chapters">
        <aside>
          <small>Reading emphasis</small>
          <Selector />
          <Downloads compact />
          <small>{p.planned ? "Planned stack" : "Stack"}</small>
          <Tags items={p.stack} />
          {p.github && (
            <a className="btn" href={p.github}>
              View repository ↗
            </a>
          )}
        </aside>
        <div>
          <Perspectives project={p} />
          <CTA href="/projects">All projects</CTA>
        </div>
      </div>
    </div>
  );
}
