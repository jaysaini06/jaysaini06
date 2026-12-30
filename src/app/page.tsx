import Universe from "@/components/universe/Universe";
import { preload } from "react-dom";
import { BeyondPreview } from "@/components/BeyondPreview";
import { LibraryPreview } from "@/components/Library";
import { Journey, Qualifications, Impact } from "@/components/Editorial";
import { profile, projects, roles } from "@/content/profile";
import { CTA, Card } from "@/components/Shared";
import { Reveal, Sculpture, Focus } from "@/components/Interactive";
import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import { meta, Schema, person, origin } from "@/lib/seo";
import { Downloads } from "@/components/Emphasis";
export const metadata = meta(
  "/",
  "Jay Saini | Software Engineering & Product Management",
  profile.academicSummary +
    " Explore software engineering and product management work.",
);
export default function Home() {
  preload("/knot.svg", { as: "image", fetchPriority: "high" });
  return (
    <>
      <Schema
        items={[
          person,
          {
            "@type": "WebSite",
            name: "Jay Saini",
            url: origin || undefined,
            author: person,
          },
        ]}
      />
      <section className="wrap hero">
        <div>
          <small className="eyebrow">
            <strong>{profile.name}</strong> &nbsp; / &nbsp; Purdue University
          </small>
          <h1>
            <span>
              Part code<span className="orange">.</span>
            </span>{" "}
            <span>
              Part <em>creativity.</em>
            </span>{" "}
            <span>All curiosity.</span>
          </h1>
          <p>
            I study computer science, business analytics, creative writing, and
            political science at Purdue. I’m interested in software engineering
            and product management.
          </p>
          <div className="careerLine">
            Expected graduation <span>· {profile.graduation}</span>
          </div>
          <div className="actions">
            <CTA href="/projects">View projects</CTA>
            <Link href="/about">
              About me <ArrowRight size={18} />
            </Link>
            <Link href="/contact">
              Contact <ArrowRight size={18} />
            </Link>
          </div>
          <Downloads compact />
        </div>
        <Sculpture />
        <a className="scroll" href="#disciplines">
          <ArrowDown size={16} /> Scroll to explore
        </a>
      </section>
      <section id="disciplines" className="dark">
        <div className="wrap pad">
          <h2>
            What I do<span className="orange">.</span>
          </h2>
          <Focus />
        </div>
      </section>
      <section id="selected" className="wrap pad selected">
        <Reveal>
          <h2>Selected work.</h2>
          <Card project={projects[0]} />
          {projects.slice(1, 3).map((p) => (
            <Link
              className="lineItem"
              key={p.slug}
              href={"/projects/" + p.slug}
            >
              {p.title} ↗
            </Link>
          ))}
          <CTA href="/projects">All projects</CTA>
        </Reveal>
      </section>
      <section className="impact">
        <div className="wrap pad">
          <h2>Engineering in Practice.</h2>
          <Impact role={roles[0]} />
          <CTA href="/experience">Explore experience</CTA>
        </div>
      </section>
      <Journey />
      <section className="wrap pad">
        <h2>Qualifications.</h2>
        <Qualifications />
        <div className="actions">
          <CTA href="/education">Education & coursework</CTA>
          <Link href="/about">All skills ↗</Link>
        </div>
      </section>
      <LibraryPreview />
      <BeyondPreview />
      <Universe />
    </>
  );
}
