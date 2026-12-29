import Image from "next/image";
import { BookOpen, HeartHandshake, Apple, ArrowRight } from "lucide-react";
import type { Project } from "@/content/profile";

export function Study({
  index: i,
  active,
}: {
  index: number;
  active: boolean;
}) {
  return (
    <div className="study" aria-hidden>
      {i === 0 ? (
        <div className="terminal">
          <b>● ● ●</b>
          {active ? (
            <code>
              queue.map(run)
              <br />↳ tasks complete
              <br />↳ log saved ✓
            </code>
          ) : (
            <code>
              for task in queue
              <br />
              　↳ run(task)
              <br />
              　↳ log(result)<span>_</span>
            </code>
          )}
        </div>
      ) : i === 1 ? (
        <div className="road">
          {(active
            ? ["Who?", "What?", "Why?"]
            : ["Discover", "Define", "Test"]
          ).map((s, j) => (
            <b key={s} style={{ marginLeft: j * 16 + "%" }}>
              {s}
            </b>
          ))}
        </div>
      ) : (
        <svg viewBox="0 0 320 150">
          {Array.from({ length: 30 }, (_, j) => (
            <path
              key={j}
              d={`M ${j * 4} 130 Q 115 ${active ? 210 - j * 9 : -160 + j * 13} 180 80 T ${315 - j * 3} 20`}
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            />
          ))}
        </svg>
      )}
    </div>
  );
}
export function Mesh() {
  return (
    <svg className="mesh" viewBox="-160 -160 320 320" aria-hidden>
      {Array.from({ length: 42 }, (_, i) => (
        <ellipse
          key={i}
          rx="145"
          ry="60"
          fill="none"
          stroke="currentColor"
          transform={`rotate(${i * 4.28})`}
        />
      ))}
    </svg>
  );
}
export function Preview({ project: p }: { project: Project }) {
  const shot = p.screenshots?.[0];
  if (shot) return <Image {...shot} alt={shot.alt} />;
  if (["reservations", "marketplace"].includes(p.slug)) {
    const booking = p.slug === "reservations";
    return (
      <div className={"system " + p.slug}>
        <small>
          Concept / {booking ? "Concurrent booking" : "Client–server"}
        </small>
        <div>
          <div>
            {(booking
              ? ["Request A", "Request B", "Request C"]
              : ["Java client"]
            ).map((t) => (
              <b key={t}>{t}</b>
            ))}
          </div>
          <svg aria-hidden viewBox="0 0 100 200">
            <path
              stroke="currentColor"
              fill="none"
              strokeWidth="4"
              d={
                booking
                  ? "M0 10 Q50 10 50 100 T100 100 M0 100H100 M0 190 Q50 190 50 100 H100"
                  : "M0 85H100 M0 115H100"
              }
            />
          </svg>
          <strong>{booking ? "Sync" : "RMI"}</strong>
          <span>{booking ? "→" : "⇄"}</span>
          <div>
            {(booking
              ? ["Shared bookings"]
              : ["User service", "Product service"]
            ).map((t) => (
              <b key={t}>{t}</b>
            ))}
          </div>
        </div>
      </div>
    );
  }
  if (p.slug !== "augment")
    return (
      <div className="print">
        <Mesh />
        <strong>{p.slug === "portfolio" ? "JS." : p.title}</strong>
      </div>
    );
  return (
    <div className="network">
      <small>Concept / Community assistance</small>
      <svg viewBox="0 0 600 400" preserveAspectRatio="none" aria-hidden>
        <path
          d="M95 205 C225 205 190 85 300 85 S390 205 505 205 M95 205 H505 M95 205 C225 205 190 325 300 325 S390 205 505 205"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeDasharray="6 5"
        />
      </svg>
      <b>
        Seeking
        <br />
        help
      </b>
      <b>
        Offering
        <br />
        help
      </b>
      {[Apple, BookOpen, HeartHandshake].map((Icon, i) => (
        <span key={i} style={{ top: 21 + i * 30 + "%" }}>
          <Icon />
          {["Food", "Education", "Volunteering"][i]}
        </span>
      ))}
    </div>
  );
}
export function Flow({ steps, label }: { steps: string[]; label: string }) {
  return (
    <figure className="flow">
      <figcaption>
        <small>{label}</small>
      </figcaption>
      <div>
        {steps.map((s, i) => (
          <div key={s}>
            {i > 0 && <ArrowRight aria-hidden />}
            <strong>{s}</strong>
          </div>
        ))}
      </div>
    </figure>
  );
}
