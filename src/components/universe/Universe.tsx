"use client";
import { lazy, Suspense, useRef, useState, useEffect } from "react";
import { Pause, Play } from "lucide-react";
import { programs } from "@/content/academic";
import "./universe.css";
const Artwork = lazy(() => import("./Artwork"));
const clamp = (n: number) => Math.max(0, Math.min(1, n));
export default function Universe() {
  const scene = useRef<HTMLElement>(null);
  const [paused, toggle] = useState(false),
    [ready, load] = useState(false),
    [compact, size] = useState(false);
  useEffect(() => {
    const el = scene.current!;
    const mobile = matchMedia(
        "(max-width: 800px), (max-width: 1024px) and (orientation:portrait)",
      ),
      quiet = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0,
      near = false;
    function paint() {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      const { top, bottom } = el.getBoundingClientRect(),
        height = innerHeight;
      const visible = top < height && bottom > 0 && !document.hidden;
      el.dataset.visible = String(visible);
      const progress = quiet.matches
        ? 1
        : clamp((height - top) / (height * 0.95));
      el.style.setProperty(
        "--arrival",
        String(quiet.matches ? 1 : clamp((progress - 0.22) / 0.61)),
      );
    }
    function schedule() {
      if (near && !frame) frame = requestAnimationFrame(paint);
    }
    function refresh() {
      size(mobile.matches);
      paint();
    }
    function observe(active: boolean) {
      near = active;
      if (active) {
        load(true);
        window.addEventListener("scroll", schedule, { passive: true });
      } else window.removeEventListener("scroll", schedule);
      paint();
    }
    const watcher =
      typeof IntersectionObserver === "undefined"
        ? null
        : new IntersectionObserver(([entry]) => observe(entry.isIntersecting), {
            rootMargin: "100% 0px",
          });
    if (watcher) watcher.observe(el);
    else observe(true);
    const resize =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(schedule)
        : null;
    resize?.observe(document.body);
    const restore = () => {
      refresh();
    };
    mobile.addEventListener("change", refresh);
    quiet.addEventListener("change", refresh);
    document.addEventListener("visibilitychange", restore);
    window.addEventListener("pageshow", restore);
    window.addEventListener("resize", schedule);
    refresh();
    return () => {
      watcher?.disconnect();
      resize?.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      mobile.removeEventListener("change", refresh);
      quiet.removeEventListener("change", refresh);
      document.removeEventListener("visibilitychange", restore);
      window.removeEventListener("pageshow", restore);
      window.removeEventListener("resize", schedule);
    };
  }, []);
  return (
    <section
      ref={scene}
      id="universe"
      aria-labelledby="cu-title"
      data-paused={paused}
    >
      <div className="cu-space">
        <div className="cu-text">
          <div className="cu-kicker">
            <i />
            The Curiosity Universe
          </div>
          <h2 id="cu-title">
            Everything is <em>connected.</em>
          </h2>
          <p>Four disciplines. Countless connections. One curious mind.</p>
          <button
            type="button"
            onClick={() => toggle((v) => !v)}
            aria-label={
              paused ? "Resume Universe motion" : "Pause Universe motion"
            }
            title={paused ? "Resume motion" : "Pause motion"}
          >
            {paused ? <Play size={17} /> : <Pause size={17} />}
          </button>
        </div>
        <div className="cu-map">
          {ready && (
            <Suspense fallback={null}>
              <Artwork key={String(compact)} compact={compact} />
            </Suspense>
          )}
          <ul aria-label="Four disciplines">
            {programs.map((p, i) => (
              <li className={"cu-world cu-w" + i} key={p.name}>
                <span className="cu-label">
                  <b aria-hidden="true">0{i + 1}</b>
                  {i === 1 ? (
                    <>
                      Business Analytics
                      <span className="sr-only">
                        {" "}
                        &amp; Information Management
                      </span>
                    </>
                  ) : (
                    p.name
                  )}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
