import { meta } from "@/lib/seo";
import { library, categories } from "@/content/publications";
import { Feature } from "@/components/Library";
import { Shelf } from "@/components/Shelf";

export const metadata = meta(
  "/writing",
  "Writing & Research",
  "Academic research, literary analysis, presentations and creative writing by Jay Saini.",
);
export default function Writing() {
  return (
    <div className="wrap pad journal">
      <small>Jay Saini / Writing & research</small>
      <h1>
        Beyond <em>the code.</em>
      </h1>
      <Shelf
        items={library}
        topics={categories.filter((c) =>
          library.some(
            (p) => p.category === c || (c === "Presentations" && p.slides),
          ),
        )}
      >
        <Feature item={library[0]} />
      </Shelf>
    </div>
  );
}
