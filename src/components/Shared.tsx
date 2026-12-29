import { FocusSummary } from "./Emphasis";
import { Magnetic } from "./Magnetic";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { profile, projects, type Project } from "@/content/profile";
import { Preview } from "./Figures";
export function CTA({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Magnetic href={href}>
      {children}
      <ArrowUpRight size={19} />
    </Magnetic>
  );
}
export function Tags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
export function Card({
  project: p,
  heading: Heading = "h3",
}: {
  project: Project;
  heading?: "h2" | "h3";
}) {
  return (
    <article className="split card">
      <Link href={"/projects/" + p.slug} className="poster">
        <span className="sr-only">{p.title} case study</span>
        <Preview project={p} />
      </Link>
      <div>
        <small>
          Work {String(projects.indexOf(p) + 1).padStart(2, "0")} &nbsp; ●{" "}
          {p.status}
        </small>
        <Heading className="sub">{p.title}</Heading>
        <FocusSummary project={p} />
        <small>{p.planned ? "Planned stack" : "Stack"}</small>
        <Tags items={p.stack} />
        <div className="actions">
          <CTA href={"/projects/" + p.slug}>Case study</CTA>
          {p.github && <a href={p.github}>GitHub ↗</a>}
        </div>
      </div>
    </article>
  );
}
export function Contact() {
  return (
    <div className="actions">
      {!profile.links.GitHub && projects[0].github && (
        <a className="btn" href={projects[0].github}>
          Augment on GitHub ↗
        </a>
      )}
      {Object.entries(profile.links).map(
        ([label, url]) =>
          url && (
            <a key={label} className="btn" href={url}>
              {label}
              <ArrowUpRight size={18} />
            </a>
          ),
      )}
    </div>
  );
}
