import { readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
const files = ["profile", "creative"]
  .map((f) => readFileSync("src/content/" + f + ".ts", "utf8"))
  .join("\n");
for (const url of new Set(
  files.match(
    /https:\/\/(?:www\.amazon\.com|www\.barnesandnoble\.com|github\.com|www\.linkedin\.com)\/[^"\s]+/g,
  ),
)) {
  try {
    console.log(
      url,
      execFileSync(
        "curl",
        [
          "--head",
          "--location",
          "--max-time",
          "12",
          "--proto",
          "=https",
          "--silent",
          "--output",
          "/dev/null",
          "--write-out",
          "%{http_code} %{url_effective}",
          url,
        ],
        { encoding: "utf8" },
      ),
    );
  } catch {
    console.log(url, "unavailable");
  }
}
