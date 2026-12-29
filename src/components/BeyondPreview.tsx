import Image from "next/image";
import { novels } from "@/content/creative";
import { CTA } from "./Shared";
export function BeyondPreview() {
  const novel = novels[0];
  return (
    <section className="wrap beyondPreview">
      <div>
        <h2>
          Beyond the <em>Résumé.</em>
        </h2>
        <p>
          From writing two books to scripting a podcast about space, I keep
          coming back to storytelling. I’m now working on <i>{novel.title}</i>,
          a high-fantasy novel.
        </p>
        <CTA href="/beyond">Explore Beyond</CTA>
      </div>
      <figure>
        <Image {...novel.art} alt={novel.art.alt} sizes="160px" />
        <figcaption>Concept artwork</figcaption>
      </figure>
    </section>
  );
}
