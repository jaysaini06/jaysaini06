import { meta } from "@/lib/seo";
import { profile } from "@/content/profile";
import { Journey, Qualifications } from "@/components/Editorial";
import { Mesh } from "@/components/Figures";

import Image from "next/image";
export const metadata = meta(
  "/about",
  "About",
  profile.academicSummary + " Explore Jay’s skills and career interests.",
);
export default function About() {
  return (
    <>
      <section className="wrap pad bio">
        <div>
          <small>About / Purdue University</small>
          <h1>
            Jay <em>Saini.</em>
          </h1>
          <p className="lead">{profile.intro}</p>
          <p>{profile.story[3]}</p>
        </div>
        {profile.portrait ? (
          <Image {...profile.portrait} alt={profile.portrait.alt} />
        ) : (
          <div className="portrait">
            <Mesh />
            <strong>JS.</strong>
            {["Engineering", "Governance", "Analytics", "Creative writing"].map(
              (s) => (
                <span key={s}>{s}</span>
              ),
            )}
          </div>
        )}
      </section>
      <Journey compact />
      <section className="wrap pad">
        <h2 id="skills">Study & practice.</h2>
        <Qualifications expanded />
      </section>
    </>
  );
}
