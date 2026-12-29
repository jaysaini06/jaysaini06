import { meta } from "@/lib/seo";
import { roles } from "@/content/profile";
import { Tags } from "@/components/Shared";
import { Impact } from "@/components/Editorial";
import { Reveal } from "@/components/Interactive";
export const metadata = meta(
  "/experience",
  "Experience",
  "Roles at HWC Engineering, Best Buy / Geek Squad, and Automacy AI.",
);
export default function Experience() {
  return (
    <section className="wrap pad timeline">
      <small>Career / Selected roles</small>
      <h1>Experience.</h1>
      {roles.map((r, i) => (
        <Reveal key={r.company}>
          <article className={"role " + (r.group ? "retail" : "")}>
            {i === 1 && (
              <div className="progression">
                Best Buy · Sales Advisor → Geek Squad Consultation Agent
              </div>
            )}
            <small>
              0{i + 1} {r.dates && " / " + r.dates}
            </small>
            <h2 className="sub">{r.company}</h2>
            <div className="position">
              <strong>{r.title}</strong>
              <span>{r.location}</span>
            </div>
            {r.workflow ? (
              <Impact role={{ ...r, operations: undefined }} />
            ) : (
              <>
                {r.overview && <p>{r.overview}</p>}
                {r.outcome && <p>{r.outcome}</p>}
              </>
            )}
            {(r.details?.length || r.tools) && (
              <details open={i === 0}>
                <summary>Responsibilities{r.tools && " & tools"}</summary>
                {r.details?.slice(r.workflow ? 1 : 0).map((s) => (
                  <p key={s}>{s}</p>
                ))}
                {r.tools && <Tags items={r.tools} />}
                {r.operations && (
                  <>
                    <strong>Product & operations</strong>
                    {r.operations.map((t) => (
                      <p key={t}>{t}</p>
                    ))}
                  </>
                )}
              </details>
            )}
          </article>
        </Reveal>
      ))}
    </section>
  );
}
