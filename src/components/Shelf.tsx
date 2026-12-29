"use client";
import { useState } from "react";
import type { Entry } from "@/content/publications";
import Link from "next/link";
export function Shelf({
  items,
  topics,
  children,
}: {
  items: Entry[];
  topics: readonly string[];
  children: React.ReactNode;
}) {
  const [q, search] = useState(""),
    [category, set] = useState("All");
  const visible = items.filter(
    (p) =>
      (category === "All" ||
        p.category === category ||
        (category === "Presentations" && p.slides)) &&
      [p.title, p.original, p.course, p.abstract, p.category, p.type, ...p.tags]
        .join(" ")
        .toLowerCase()
        .includes(q.trim().toLowerCase()),
  );
  return (
    <>
      <div className="tools">
        <label>
          Search the collection
          <input
            type="search"
            placeholder="Title, subject or course"
            value={q}
            onChange={(e) => search(e.target.value)}
          />
        </label>
        <label>
          Category
          <select value={category} onChange={(e) => set(e.target.value)}>
            {["All", ...topics].map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
      </div>
      <div role="status" className="count">
        {visible.length} {visible.length === 1 ? "work" : "works"}
        {!visible.length && " · Try a different topic or search term."}
      </div>
      {visible.map((p) =>
        p.featured ? (
          <div key={p.slug}>{children}</div>
        ) : (
          <article key={p.slug} className="issue">
            <small>
              <span>{p.category}</span>
              <span>{p.course}</span>
            </small>
            <div>
              <h2>
                <Link
                  href={
                    "/writing/" +
                    p.slug +
                    (category === "Presentations" ? "#slides" : "")
                  }
                >
                  {p.title} ↗
                </Link>
              </h2>
              <p>{p.abstract}</p>
            </div>
            <small>
              <span>{p.type}</span>
              <span>
                {p.status === "Published"
                  ? p.minutes + " min read"
                  : "Overview"}
              </span>
              {p.date && <span>{p.date}</span>}
            </small>
          </article>
        ),
      )}
    </>
  );
}
