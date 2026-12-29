import { meta, Schema, person } from "@/lib/seo";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { books, creativeIntro, novels, podcasts } from "@/content/creative";

export const metadata = meta(
  "/beyond",
  "Beyond the Résumé",
  "Jay Saini’s creative work, from The Darklight Saga and Over Totality to the upcoming high-fantasy novel Eternal Stones.",
);
function SeasonArt({
  art,
  hero = false,
}: {
  art: (typeof podcasts)[number]["releases"][number];
  hero?: boolean;
}) {
  return (
    <Image
      src={art.src}
      width={art.width}
      height={art.height}
      alt={art.alt}
      sizes={
        hero
          ? "(max-width: 455px) 45vw, (max-width: 760px) 202px, (max-width: 1745px) 24vw, 405px"
          : "(max-width: 680px) 42vw, (max-width: 1745px) 17vw, 294px"
      }
    />
  );
}
function Orbits() {
  return (
    <svg className="rings" viewBox="-300 -300 600 600" aria-hidden="true">
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <ellipse
          key={i}
          rx={280 - i * 13}
          ry={120 + i * 18}
          transform={`rotate(${i * 12 - 48})`}
          stroke="currentColor"
          strokeWidth=".9"
          fill="none"
        />
      ))}
      {[
        [-218, -107],
        [215, 86],
        [131, -207],
        [-162, 206],
      ].map(([x, y]) => (
        <path
          key={x}
          fill="currentColor"
          transform={`translate(${x} ${y})`}
          d="M0 -15 Q1 -1 10 0 Q1 1 0 15 Q-1 1 -10 0 Q-1 -1 0 -15"
        />
      ))}
    </svg>
  );
}
export default function Beyond() {
  return (
    <div className="beyond">
      <Schema
        items={[...books, ...novels].map((b) => ({
          "@type": "Book",
          name: b.title,
          author: person,
          creativeWorkStatus: b.status,
        }))}
      />
      <section className="wrap beyondHead">
        <h1>
          Beyond the <em>Résumé.</em>
        </h1>
        <p>{creativeIntro}</p>
        <div className="credits">
          {[
            [books.length, "published books"],
            [podcasts.reduce((n, p) => n + p.seasons, 0), "podcast seasons"],
            [
              novels.length,
              novels.length === 1 ? "upcoming novel" : "upcoming novels",
            ],
          ].map(([n, label]) => (
            <span key={label}>
              <b>{n}</b> {label}
            </span>
          ))}
        </div>
      </section>
      {novels.map((n, i) => (
        <section key={n.title} className="amber">
          <div className="wrap creativeSplit">
            <div>
              <small>
                {n.genre} / {n.type}
              </small>
              <h2>{n.title}</h2>
              <p className="byline">By {n.author}</p>
              <p>{n.description}</p>
              <dl>
                <div>
                  <dt>Status</dt>
                  <dd>{n.status}</dd>
                </div>
                <div>
                  <dt>Target release</dt>
                  <dd>{n.target}</dd>
                </div>
              </dl>
            </div>
            <figure className="artStage">
              <Orbits />
              <Image
                {...n.art}
                alt={n.art.alt}
                preload={i === 0}
                sizes="(max-width: 760px) 66vw, (max-width: 1500px) 26vw, 390px"
              />
              <figcaption>{n.caption}</figcaption>
            </figure>
          </div>
        </section>
      ))}
      <section className="midnight">
        <div className="wrap pad">
          <small>Published books</small>
          <h2>The Darklight Saga</h2>
          <div className="saga">
            {books.map((b) => (
              <article key={b.title}>
                <div className="shelfArt">
                  <Image
                    {...b.art}
                    alt={b.art.alt}
                    sizes="(max-width: 760px) 66vw, (max-width: 1200px) 28vw, 330px"
                  />
                </div>
                <div className="bookInfo">
                  <small>
                    {b.type} · {b.status} · {b.author}
                  </small>
                  <h3>{b.title}</h3>
                  <div>
                    {Object.entries(b.retailers).map(([store, url]) => (
                      <a
                        key={store}
                        href={url}
                        aria-label={store + " — " + b.title}
                      >
                        {store}
                        <ArrowUpRight size={16} aria-hidden />
                      </a>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      {podcasts.map((p) => (
        <section className="broadcast" key={p.title}>
          <div className="wrap creativeSplit">
            <div className="artStage">
              <Orbits />
              <SeasonArt art={p.releases[0]} hero />
            </div>
            <div>
              <small>Podcast / {p.dates}</small>
              <h2>{p.title}</h2>
              <p className="byline">{p.role}</p>
              <p>{p.description}</p>
              <p>
                All {p.seasons} seasons were distributed on {p.distribution}.
              </p>
              <ul>
                {p.skills.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="wrap retrospective">
            <h3>{p.retrospective}</h3>
            <div className="seasonGrid">
              {p.releases.map((art) => (
                <figure key={art.src}>
                  <SeasonArt art={art} />
                  <figcaption>{art.label}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}
