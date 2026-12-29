"use client";
import { createContext, useContext, useState } from "react";
import Link from "next/link";
import { routesByFocus, type Project } from "@/content/profile";
type FileOption = { name: string; href: string; mode: number };
const Context = createContext({
  files: [] as FileOption[],
  mode: 0,
  set: (_mode: number) => {
    void _mode;
  },
});
export function Preferences({
  children,
  files,
}: {
  children: React.ReactNode;
  files: FileOption[];
}) {
  const [mode, set] = useState(0);
  return (
    <Context.Provider value={{ mode, set, files }}>{children}</Context.Provider>
  );
}
export function useMode() {
  return useContext(Context).mode;
}
export function Selector() {
  const { mode, set } = useContext(Context);
  return (
    <div
      className="filters perspectives"
      role="group"
      aria-label="Emphasize a discipline"
    >
      {["All", "Software Engineering", "Product Management"].map((v, i) => (
        <button key={v} aria-pressed={mode === i} onClick={() => set(i)}>
          {v}
        </button>
      ))}
    </div>
  );
}
export function Downloads({ compact = false }: { compact?: boolean }) {
  const { mode, files } = useContext(Context);
  if (!files.length) return null;
  const links = (
    <div className="resumeChoices">
      {[...files]
        .sort((a, b) => Number(b.mode === mode) - Number(a.mode === mode))
        .map((f) => (
          <div key={f.href}>
            <strong>{f.name} Résumé</strong>
            <a href={f.href} aria-label={"View PDF of " + f.name + " résumé"}>
              View PDF
            </a>
            <a
              href={f.href + "?download"}
              download
              aria-label={"Download " + f.name + " résumé PDF"}
            >
              Download ↓
            </a>
          </div>
        ))}
    </div>
  );
  return compact ? (
    <details className="resumeMenu">
      <summary>Résumés</summary>
      {links}
    </details>
  ) : (
    links
  );
}
export function ReadingPath() {
  const mode = useMode();
  return (
    <div className="readingPath" aria-live="polite">
      {mode !== 0 && (
        <>
          <p>{routesByFocus[mode - 1].intro}</p>
          <div>
            {routesByFocus[mode - 1].links.map(([href, name]) => (
              <Link key={href} href={href}>
                {name} ↗
              </Link>
            ))}
          </div>
        </>
      )}
      <Downloads />
    </div>
  );
}
export function FocusSummary({ project: p }: { project: Project }) {
  const mode = useMode();
  return <p>{mode === 2 ? (p.productSummary ?? p.summary) : p.summary}</p>;
}
export function PracticeText({
  technical,
  operations,
}: {
  technical?: string;
  operations?: string;
}) {
  const mode = useMode();
  return <p>{mode === 2 && operations ? operations : technical}</p>;
}
export function Perspectives({ project: p }: { project: Project }) {
  const mode = useMode();
  const sections = [
    { title: "Engineering", body: p.engineering },
    { title: "Product", body: p.product },
  ];
  return (
    <div aria-live="polite">
      {(mode === 2 ? sections.reverse() : sections).map((s) => (
        <section
          key={s.title}
          className={
            mode && s.title === (mode === 2 ? "Product" : "Engineering")
              ? "priority"
              : ""
          }
        >
          <h2 className="sub">{s.title}</h2>
          {Object.entries(s.body).map(([heading, text]) => (
            <div key={heading}>
              <strong>{heading}</strong>
              <p>{text}</p>
            </div>
          ))}
          {s.title === "Engineering" &&
            p.capabilities?.map((c) => (
              <div className="lineItem" key={c.name}>
                {c.name}
                <small>{c.status}</small>
              </div>
            ))}
        </section>
      ))}
    </div>
  );
}
