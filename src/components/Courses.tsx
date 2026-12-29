"use client";
import { useEffect, useRef, useState } from "react";
import { areas, type PublicCourse } from "@/content/academic";
export function CourseRow({ c }: { c: PublicCourse }) {
  return (
    <article className="course">
      <div>
        {c.code && <small>{c.code}</small>}
        <strong>{c.title}</strong>
      </div>
    </article>
  );
}
export function Courses({ courses }: { courses: PublicCourse[] }) {
  const panel = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    if (location.hash === "#courses" && panel.current)
      panel.current.open = true;
  }, []);
  const [area, setArea] = useState("All"),
    [query, setQuery] = useState("");
  const normalize = (s: string) => s.toLowerCase().replace(/\s/g, "");
  const matches = courses.filter(
    (c) =>
      (area === "All" || c.area === area) &&
      normalize((c.code ?? "") + " " + c.title).includes(normalize(query)),
  );
  return (
    <details ref={panel} id="courses">
      <summary>
        <span className="whenClosed">Explore all coursework</span>
        <span className="whenOpen">Close coursework library</span>{" "}
        <small>{courses.length} courses</small>
      </summary>
      <div className="tools">
        <label>
          Course name or code
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search courses"
          />
        </label>
        <label>
          Discipline
          <select value={area} onChange={(e) => setArea(e.target.value)}>
            {["All", ...areas].map((a) => (
              <option key={a}>{a}</option>
            ))}
          </select>
        </label>
      </div>
      <p role="status">
        {matches.length} {matches.length === 1 ? "result" : "results"}
      </p>
      {matches.map((c) => (
        <CourseRow key={c.title} c={c} />
      ))}
    </details>
  );
}
