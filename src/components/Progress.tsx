"use client";
import { useScroll, motion } from "motion/react";
import { useState } from "react";
export function Progress() {
  const { scrollYProgress } = useScroll();
  return (
    <motion.div
      className="progress"
      aria-hidden
      style={{ scaleX: scrollYProgress }}
    />
  );
}
export function Slides({ pages }: { pages: string[][] }) {
  const [i, set] = useState(0);
  return (
    <section id="slides">
      <h2 className="sub">The Cost of Dreaming</h2>
      <p>
        ENGL 214 · Presentation Two · Text edition ·{" "}
        {Math.ceil(pages.flat().join(" ").split(/\s+/).length / 200)} min read
      </p>
      <div
        className="pager"
        role="group"
        aria-label="Presentation navigation"
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
            e.preventDefault();
            set((current) =>
              Math.max(
                0,
                Math.min(
                  pages.length - 1,
                  current + (e.key === "ArrowRight" ? 1 : -1),
                ),
              ),
            );
          }
        }}
      >
        <button aria-disabled={!i} onClick={() => i > 0 && set(i - 1)}>
          ← Previous
        </button>
        <span role="status">
          Slide {i + 1} / {pages.length}
        </span>
        <button
          aria-disabled={i === pages.length - 1}
          onClick={() => i < pages.length - 1 && set(i + 1)}
        >
          Next →
        </button>
      </div>
      <div aria-live="polite">
        {pages.map((lines, n) => (
          <div key={n} className="slide" data-active={n === i}>
            {lines.map((line, j) => (
              <p key={j}>{line}</p>
            ))}
          </div>
        ))}
      </div>
      <a download href="/publications/dreaming-slides.pdf">
        Download presentation (PDF) ↓
      </a>
    </section>
  );
}
