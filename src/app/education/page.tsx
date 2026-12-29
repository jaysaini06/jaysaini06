import { meta } from "@/lib/seo";
import { Courses, CourseRow } from "@/components/Courses";

import {
  campus,
  graduation,
  areas,
  programs,
  academicSummary,
} from "@/content/academic";
import { courses } from "@/content/coursework";
import Link from "next/link";
export const metadata = meta("/education", "Education", academicSummary);
export default function Education() {
  return (
    <div className="wrap pad academics">
      <section className="university">
        <div>
          <small>Education / Degrees in progress</small>
          <h1>
            Purdue <em>University.</em>
          </h1>
          <p>
            {campus} · Expected {graduation}
          </p>
        </div>
        <p>
          Computer science gives me the tools to build a system. Analytics helps
          me evaluate it. Writing helps me explain it, and political science
          asks who gets to shape it.
        </p>
      </section>
      <div className="profiles">
        {programs.map((p, i) => (
          <section className="program" id={"program-" + i} key={p.name}>
            <small>
              0{i + 1} / Expected {graduation}
            </small>
            <h2>
              {p.degree} {p.name}
            </h2>
            <p>{p.focus}</p>
            <strong>{p.skills.join(" · ")}</strong>
            <div>
              <small>Selected coursework</small>
              {courses
                .filter((c) => c.area === areas[i] && c.featured)
                .map((c) => (
                  <CourseRow key={c.title} c={c} />
                ))}
            </div>
            <details>
              <summary>Related work</summary>
              {p.links.map(([url, title]) => (
                <Link key={url} href={url}>
                  {title} ↗
                </Link>
              ))}
            </details>
          </section>
        ))}
      </div>
      <Courses courses={courses} />
    </div>
  );
}
