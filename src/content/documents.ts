import "server-only";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
const choices = [
  {
    role: "swe",
    name: "Software Engineering",
    mode: 1,
    digest: "c69dcce4dd1e25941d9f65374584679602de4fc24d615f72007cc5a7a697f2d3",
  },
  {
    role: "pm",
    name: "Product Management",
    mode: 2,
    digest: "4363af23c59ee127484bb690c0e4046c4cedf9e623248595351387d45c5301ad",
  },
];
export function approvedResume(role: string) {
  const entry = choices.find((r) => r.role === role);
  if (!entry?.digest || !/^[a-f0-9]{64}$/.test(entry.digest)) return;
  const filename = "jay-saini-" + entry.role + "-resume.pdf";
  try {
    const bytes = readFileSync(process.cwd() + "/approved-resumes/" + filename);
    if (
      bytes.subarray(0, 5).toString() !== "%PDF-" ||
      !bytes.includes("%%EOF") ||
      createHash("sha256").update(bytes).digest("hex") !== entry.digest
    )
      return;
    return { bytes, filename };
  } catch {
    return;
  }
}
export const resumes = choices
  .filter((r) => approvedResume(r.role))
  .map(({ name, mode, role }) => ({ name, mode, href: "/resumes/" + role }));
