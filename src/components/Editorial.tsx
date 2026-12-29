import { profile, skills, type Position } from "@/content/profile";
import { PracticeText } from "./Emphasis";
import { Reveal } from "./Interactive";
import { Flow, Mesh } from "./Figures";
import { ScanSearch, Workflow, ListChecks } from "lucide-react";
import Link from "next/link";
export function Impact({ role: r }: { role: Position }) {
  const icons = [ScanSearch, Workflow, ListChecks];
  return (
    <div className="impactBody">
      <div>
        <small>
          {r.company} / {r.title}
        </small>
        <h3>{r.overview}</h3>
        <PracticeText
          technical={r.details?.[0]}
          operations={r.operations?.[0]}
        />
        {r.outcome && <strong>{r.outcome}</strong>}
      </div>
      <div>
        {r.workflow && (
          <Flow steps={r.workflow} label="Provisioning workflow" />
        )}
        {r.stages && (
          <ol className="practiceSteps">
            {r.stages.map((step, i) => {
              const Icon = icons[i] ?? Workflow;
              return (
                <li key={step}>
                  <Icon size={25} aria-hidden />
                  {step}
                </li>
              );
            })}
          </ol>
        )}
      </div>
    </div>
  );
}
export function Journey({ compact = false }: { compact?: boolean }) {
  return (
    <section className="dark">
      <div className="wrap pad journey">
        <div>
          <h2>
            My journey<span className="orange">.</span>
          </h2>
          <Mesh />
        </div>
        <div className="story">
          {profile.story.slice(0, compact ? 3 : 4).map((s, i) => (
            <Reveal key={s}>
              <small>
                0{i + 1} /{" "}
                {
                  [
                    "Purdue University",
                    "HWC Engineering",
                    "Augment",
                    "Looking ahead",
                  ][i]
                }
              </small>
              <p>{s}</p>
              {i === 2 && (
                <Link href="/projects/augment">Read the case study ↗</Link>
              )}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
export function Qualifications({ expanded = false }: { expanded?: boolean }) {
  return (
    <div className={"bento " + (expanded ? "expanded" : "")}>
      <div className="school">
        <small>Degrees in progress · Expected {profile.graduation}</small>
        <h3>
          <Link href="/education">{profile.school} ↗</Link>
        </h3>
        {profile.studies.map((s) => (
          <p key={s}>{s}</p>
        ))}
        <Mesh />
      </div>
      {Object.entries(skills)
        .slice(0, expanded ? undefined : 4)
        .map(([group, items], i) => (
          <div key={group}>
            <small>
              0{i + 1} / {group}
            </small>
            <ul className="skillList">
              {items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      <div className="ideas">
        <small>Product thinking</small>
        <h3>Who needs help?</h3>
        <Link href="/projects/augment">Product scope for Augment ↗</Link>
      </div>
      <div className="writing">
        <small>Interests</small>
        <h3>{profile.interests}</h3>
      </div>
    </div>
  );
}
