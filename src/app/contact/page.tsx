import { meta } from "@/lib/seo";
import { profile } from "@/content/profile";
import { Selector, Downloads } from "@/components/Emphasis";
import { resumes } from "@/content/documents";
import { Contact } from "@/components/Shared";
import { Mesh } from "@/components/Figures";
export const metadata = meta(
  "/contact",
  "Contact",
  "Contact Jay Saini by email, LinkedIn or GitHub about software engineering and product management opportunities.",
);
export default function Page() {
  return (
    <section className="wrap pad bio contact">
      <div>
        <small>Contact / Jay Saini</small>
        <h1>
          Let’s talk
          <br />
          <em>ideas.</em>
        </h1>
        <p className="lead">
          I’m interested in software engineering and product management
          opportunities.
        </p>
        <p>
          {profile.location}
          <br />
          <a className="underline" href={profile.links.Email}>
            {profile.links.Email.slice(7)}
          </a>
        </p>
        <Contact />
        {resumes.length > 0 && (
          <>
            <Selector />
            <Downloads />
          </>
        )}
      </div>
      <div className="signal" aria-hidden>
        <Mesh />
        <strong>↗</strong>
      </div>
    </section>
  );
}
