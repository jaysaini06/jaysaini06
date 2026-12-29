import "server-only";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
const choices = [
  {
    role: "swe",
    name: "Software Engineering",
    mode: 1,
    digest: process.env.SWE_RESUME_SHA256,
  },
  {
    role: "pm",
    name: "Product Management",
    mode: 2,
    digest: process.env.PM_RESUME_SHA256,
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
