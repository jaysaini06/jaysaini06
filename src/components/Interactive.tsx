"use client";
import { motion, useReducedMotion, useSpring } from "motion/react";
import { useState } from "react";
import { CodeXml, MousePointer2 } from "lucide-react";
import { disciplines, categories, projects } from "@/content/profile";
import Link from "next/link";
import { ReadingPath, Selector, useMode } from "./Emphasis";
import { Study } from "./Figures";
import { Card } from "./Shared";
export function Reveal({ children }: { children: React.ReactNode }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      initial={false}
      whileInView={reduced ? undefined : { y: [8, 0], opacity: [0.9, 1] }}
      viewport={{ once: true }}
      transition={{ duration: 0.38 }}
    >
      {children}
    </motion.div>
  );
}
export function Sculpture() {
  const reduced = useReducedMotion();
  const rotate = useSpring(0, { stiffness: 85, damping: 15 });
  return (
    <div
      className="art"
      aria-hidden
      onPointerMove={(e) => {
        const b = e.currentTarget.getBoundingClientRect();
        if (!reduced) rotate.set(24 * ((e.clientX - b.left) / b.width - 0.5));
      }}
      onPointerLeave={() => rotate.set(0)}
    >
      <div className="orbit" />
      <motion.div className="knot" style={{ rotate }} />
      <CodeXml className="code" />
      <MousePointer2 className="pointer" fill="var(--lime)" />
      <svg viewBox="0 0 100 100" className="star">
        {Array.from({ length: 6 }, (_, i) => (
          <rect
            key={i}
            x="44"
            y="1"
            width="12"
            height="98"
            transform={"rotate(" + i * 30 + " 50 50)"}
          />
        ))}
      </svg>
      <small>Fig. 01 &nbsp; / &nbsp; Curiosity knot</small>
    </div>
  );
}
function Demo({ index }: { index: number }) {
  const [active, setActive] = useState(false);
  return (
    <button
      className="demo"
      aria-pressed={active}
      onClick={() => setActive(!active)}
    >
      <Study index={index} active={active} />
      <span>
        {["Run example", "Show planning questions", "Reshape curves"][index]} ↻
      </span>
    </button>
  );
}
export function Focus() {
  const mode = useMode();
  return (
    <>
      <Selector />
      <ReadingPath />
      <div className="fields" aria-live="polite">
        {(mode === 2 ? [1, 0, 2] : [0, 1, 2]).map((i) => {
          return (
            <article
              className={"field f" + i}
              key={i}
              data-focus={mode === i + 1}
            >
              <Demo index={i} />
              <div>
                <h3>{disciplines[i][0]}</h3>
                <p>{disciplines[i][1]}</p>
                {mode === i + 1 && (
                  <Link href={i ? "/projects/augment" : "/experience"}>
                    {i ? "Explore Augment" : "Explore automation"} ↗
                  </Link>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </>
  );
}
export function Gallery() {
  const [filter, set] = useState<string>("All");
  return (
    <>
      <div className="filters" role="group" aria-label="Filter projects">
        {[
          "All",
          ...categories.filter((c) =>
            projects.some((p) => p.categories.includes(c)),
          ),
        ].map((c) => (
          <button key={c} onClick={() => set(c)} aria-pressed={filter === c}>
            {c}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {projects
          .filter(
            (p) => filter === "All" || p.categories.some((c) => c === filter),
          )
          .map((p) => (
            <Card heading="h2" key={p.slug} project={p} />
          ))}
      </div>
    </>
  );
}
