import { memo, useState, useEffect, type CSSProperties } from "react";
import Motif from "./Motif";
import { programs } from "@/content/academic";
type Point = [number, number];
export const ink = ["#ff713e", "#ba92ff", "#ffa886", "#d7ff52", "#c4aaff"];
export const locations: Point[] = [
  [275, 139],
  [925, 139],
  [275, 410],
  [925, 410],
  [600, 276],
];
const tau = Math.PI * 2;
// A family of sections cut through a twisted torus, a cube, a saddle, a bloom and a globe.
function section(k: number, t: number) {
  const a = t * tau;
  if (k === 0)
    return (
      <path
        d="M-57 -35 0 -68 57 -35 57 35 0 68 -57 35Z M-57 -35 0 -3 57 -35 M0 -3V68"
        transform={`rotate(${t * 60}) scale(${0.32 + t * 0.69})`}
      />
    );
  if (k === 1)
    return (
      <path
        d={`M-71 ${-44 + 86 * t} C-15 ${-91 + t * 87} 17 ${95 - t * 83} 71 ${42 - t * 90}`}
        transform={`rotate(${-26 + 39 * t})`}
      />
    );
  if (k === 2)
    return (
      <ellipse
        rx="59"
        ry="29"
        cx={16 * Math.cos(3 * a)}
        cy={14 * Math.sin(3 * a)}
        transform={`rotate(${360 * t})`}
      />
    );
  if (k === 3)
    return (
      <ellipse rx="63" ry={5 + t * 54} transform={`rotate(${-40 + 52 * t})`} />
    );
  return (
    <ellipse
      cx={72 + 5 * Math.sin(3 * a)}
      rx={28 + 8 * Math.sin(3 * a)}
      ry="41"
      transform={`rotate(${360 * t}) rotate(${38 * Math.cos(3 * a)} 72 0)`}
    />
  );
}
export const Surface = memo(function Surface({ k }: { k: number }) {
  const n = [23, 48, 55, 23, 108][k];
  return (
    <svg
      viewBox="-135 -135 270 270"
      aria-hidden="true"
      className="cu-surface"
      fill="none"
      stroke="currentColor"
    >
      <circle r={k === 4 ? 121 : 85} strokeDasharray="1 5" opacity=".55" />
      <g className="cu-orbit" strokeWidth=".65" opacity=".72">
        {[0, 1, 2].map((i) => (
          <ellipse
            key={i}
            rx={k === 4 ? 133 - i * 5 : 92 - i * 6}
            ry={k === 4 ? 52 + i * 14 : 35 + i * 9}
            transform={`rotate(${-28 + 27 * i + k * 13})`}
          />
        ))}
        <circle cx={k === 4 ? 121 : 85} r="3" fill="currentColor" />
      </g>
      <g className="cu-spin" strokeWidth={k === 4 ? 0.85 : 1.1}>
        {Array.from({ length: n }, (_, i) => (
          <g key={i} opacity={0.52 + 0.46 * Math.cos((i / n) * 6) ** 2}>
            {section(k, i / n)}
            {k === 3 && (
              <ellipse
                rx="63"
                ry={4 + i * 2.4}
                transform="rotate(68)"
                opacity=".56"
              />
            )}
          </g>
        ))}
      </g>
    </svg>
  );
});
function curve([x, y]: Point, [u, v]: Point, bend: number) {
  return `M${x} ${y} C${x + (u - x) * 0.42} ${y + bend} ${u - (u - x) * 0.42} ${v - bend} ${u} ${v}`;
}
function Threads() {
  return (
    <svg
      className="cu-threads"
      viewBox="0 0 1200 550"
      fill="none"
      aria-hidden="true"
    >
      <g className="cu-field" stroke="#cbbaff" strokeWidth=".6">
        {Array.from({ length: 12 }, (_, i) => (
          <ellipse
            key={i}
            cx="600"
            cy="275"
            rx={350 + i * 17}
            ry={140 + i * 16}
            opacity={0.18 - i * 0.011}
            transform={`rotate(${-18 + i * 3} 600 275)`}
          />
        ))}
      </g>
      {locations.slice(0, 4).map((p, i) => (
        <g key={i} stroke={ink[i]} opacity=".88">
          {Array.from({ length: 7 }, (_, j) => (
            <path
              className="cu-ray"
              key={j}
              pathLength="1"
              d={curve(locations[4], p, (i < 2 ? -1 : 1) * (j * 20 - 30))}
              opacity={j === 3 ? 1 : 0.38}
              strokeWidth={j === 3 ? 1.3 : 0.7}
            />
          ))}
          <path
            className="cu-pulse"
            d={curve(locations[4], p, i < 2 ? -30 : 30)}
            strokeWidth="2"
            strokeDasharray="6 390"
          />
        </g>
      ))}
    </svg>
  );
}
function CompactThreads() {
  return (
    <svg
      className="cu-compact"
      aria-hidden="true"
      viewBox="0 0 340 410"
      fill="none"
    >
      {ink.slice(0, 4).map((color, i) => (
        <g stroke={color} key={i}>
          {[0, 1, 2].map((j) => (
            <path
              key={j}
              d={`M170 204 Q${(i % 2 ? 294 : 46) + (j - 1) * 22} ${206 + (j - 1) * 16} ${i % 2 ? 267 : 73} ${i < 2 ? 65 : 321}`}
              opacity={j === 1 ? 0.9 : 0.35}
            />
          ))}
        </g>
      ))}
    </svg>
  );
}
// Public subset of the V7.1 graph, retaining its discipline indices and stable anchors.
type Body = {
  id: string;
  label: string;
  worlds: number[];
  point: Point;
  small?: Point;
  size: number;
  featured?: boolean;
};
const bodies: Body[] = [
  {
    id: "reservations",
    label: "Reservations",
    worlds: [0, 1],
    point: [98, 65],
    size: 34,
  },
  {
    id: "marketplace",
    label: "Marketplace",
    worlds: [0, 1],
    point: [92, 167],
    size: 32,
  },
  {
    id: "augment",
    label: "Augment",
    worlds: [0, 1, 3],
    point: [452, 102],
    small: [170, 39],
    size: 44,
    featured: true,
  },
  {
    id: "HWC Engineering",
    label: "HWC Engineering",
    worlds: [0, 1],
    point: [632, 47],
    size: 36,
    featured: true,
  },
  {
    id: "Automacy AI",
    label: "Automacy AI",
    worlds: [1],
    point: [1100, 110],
    size: 39,
  },
  {
    id: "portfolio",
    label: "Portfolio",
    worlds: [0, 2],
    point: [152, 280],
    small: [43, 187],
    size: 38,
  },
  {
    id: "eternal",
    label: "Eternal Stones",
    worlds: [2],
    point: [96, 376],
    small: [170, 335],
    size: 45,
    featured: true,
  },
  {
    id: "book0",
    label: "Darklight Saga",
    worlds: [2],
    point: [110, 477],
    size: 32,
  },
  {
    id: "space",
    label: "Over Totality",
    worlds: [2],
    point: [448, 432],
    size: 42,
    featured: true,
  },
  {
    id: "data-ai-governance",
    label: "Apple AI governance",
    worlds: [3, 0, 1],
    point: [762, 404],
    small: [295, 187],
    size: 42,
    featured: true,
  },
];
const compactWorlds: Point[] = [
  [73, 65],
  [267, 65],
  [73, 321],
  [267, 321],
];
const Frames = memo(function Frames({ compact }: { compact: boolean }) {
  return (
    <div className="cu-art" aria-hidden="true">
      {compact ? <CompactThreads /> : <Threads />}
      {ink.map((color, i) => (
        <div key={i} className={"cu-world cu-w" + i} style={{ color }}>
          <div className="cu-scale">
            <Surface k={i} />
          </div>
          {i === 4 && (
            <span className="logo">
              JS<span>.</span>
            </span>
          )}
        </div>
      ))}
    </div>
  );
});
export default memo(function Artwork({ compact }: { compact: boolean }) {
  const [hover, highlight] = useState(""),
    [selected, pin] = useState(""),
    [focus, mark] = useState("");
  const active = focus || hover || selected;
  const nodes = compact ? bodies.filter((b) => b.small) : bodies;
  const [width, height] = compact ? [340, 410] : [1200, 550];
  const point = (b: Body) => (compact ? b.small! : b.point);
  useEffect(() => {
    if (!active) return;
    const clear = () => {
      pin("");
      mark("");
      highlight("");
    };
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") clear();
    };
    const outside = (e: PointerEvent) => {
      if (!(e.target as Element).closest(".cu-node")) clear();
    };
    document.addEventListener("keydown", key);
    document.addEventListener("pointerdown", outside);
    return () => {
      document.removeEventListener("keydown", key);
      document.removeEventListener("pointerdown", outside);
    };
  }, [active]);
  return (
    <>
      <svg
        aria-hidden="true"
        className="cu-web"
        viewBox={`0 0 ${width} ${height}`}
      >
        {nodes.map((b, i) => (
          <g
            key={b.id}
            data-tone={!active ? "rest" : active === b.id ? "lit" : "quiet"}
          >
            {b.worlds.map((w, j) => {
              const start = (compact ? compactWorlds : locations)[w],
                end = point(b);
              const bend = compact
                ? w < 2
                  ? -26
                  : 26
                : j
                  ? w < 2
                    ? -132
                    : 134
                  : i % 2
                    ? 27
                    : -28;
              const d = curve(start, end, bend);
              return (
                <g key={w} stroke={ink[w]}>
                  <path
                    d={d}
                    className="cu-link"
                    pathLength="1"
                    data-cross={j > 0}
                  />
                  <path
                    d={d}
                    className="cu-spark"
                    pathLength="1"
                    style={{ animationDelay: -(i * 1.7 + j * 2.3) + "s" }}
                  />
                </g>
              );
            })}
          </g>
        ))}
      </svg>
      <Frames compact={compact} />
      {nodes.map((b, i) => {
        const [x, y] = point(b);
        return (
          <button
            key={b.id}
            type="button"
            className="cu-node"
            data-name={b.id}
            data-lit={active === b.id}
            data-featured={compact ? b.id === "augment" : !!b.featured}
            style={
              {
                left: (x / width) * 100 + "%",
                top: (y / height) * 100 + "%",
                color: ink[b.worlds[0]],
                "--diameter": b.size / 12 + "cqw",
                "--phase": -i * 3 + "s",
              } as CSSProperties
            }
            aria-label={
              b.label + " · " + b.worlds.map((w) => programs[w].name).join(", ")
            }
            aria-pressed={selected === b.id}
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse") {
                mark("");
                highlight(b.id);
              }
            }}
            onPointerLeave={() => highlight("")}
            onFocus={(e) => {
              if (e.currentTarget.matches(":focus-visible")) mark(b.id);
            }}
            onBlur={() => {
              mark("");
              pin("");
            }}
            onClick={() => pin(selected === b.id ? "" : b.id)}
          >
            <span className="cu-moon">
              <Motif id={b.id} />
            </span>
            <span className="cu-name">
              {compact && b.id === "data-ai-governance" ? "Apple AI" : b.label}
            </span>
          </button>
        );
      })}
    </>
  );
});
