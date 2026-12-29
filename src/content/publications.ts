import report from "./apple-report.json";
import editions from "./editions.json";
export const categories = [
  "AI & Technology Governance",
  "Public Policy & Political Science",
  "Research & Technical Communication",
  "Literary Analysis",
  "Creative Writing",
  "Presentations",
] as const;
type Publication = {
  slug: string;
  title: string;
  original?: string;
  date?: string;
  course: string;
  type: string;
  category: (typeof categories)[number];
  tags: string[];
  abstract: string;
  status:
    | "Academic draft"
    | "Published"
    | "Featured overview"
    | "Pending review"
    | "Private draft";
  edition?: keyof typeof editions.works;
  featured?: boolean;
  slides?: boolean;
  sections?: Record<string, string>;
};
// Keep administrative decisions server-side. Only the allowlisted library reaches readers.
export const documentDecisions = {
  governanceReport: "Academic draft",
  governancePresentation: "Pending review",
  climatePaper: "Pending review",
  communicationPaper: "Private draft",
} as const satisfies Record<string, Publication["status"]>;
const records: Publication[] = [
  {
    slug: "data-ai-governance",
    title:
      "Apple’s AI Governance Strategy: Organizational Risk, Regulation & Accountability",
    original: "Apple’s AI Governance Strategy",
    date: "December 13, 2026",
    course: "POL 52801",
    type: "Academic research report",
    category: categories[0],
    tags: [
      "AI risk management",
      "Consumer privacy",
      "Vendor oversight",
      "Regulatory compliance",
    ],
    featured: true,
    status: documentDecisions.governanceReport,
    abstract:
      "How should a company that handles personal information decide when an AI feature is ready to ship? This academic analysis of Apple connects the design of privacy safeguards with decisions about procurement, human oversight and board accountability.",
    sections: {
      "Where responsibility changes hands":
        "The report follows requests across on-device processing, Private Cloud Compute and third-party services. It identifies a governance problem at the handoff. A consumer’s privacy expectations may stay the same even when the organization processing the request changes.",
      "Before a release":
        "The proposed strategy calls for an AI impact assessment before each new feature or update. Teams would identify affected users, classify risks, test for harm and decide where human review is needed. Audits would track corrective action after launch.",
      "Beyond the contract":
        "The report proposes including data protection and security requirements in vendor selection, alongside cost and technical capability. Annual reviews would check whether suppliers continue to meet those commitments.",
      "Accountability and compliance":
        "The analysis distinguishes legal obligations from voluntary risk management standards. It recommends board oversight, a cross-functional AI governance committee, role-specific employee training and quarterly reporting on risks and remediation.",
      "Three perspectives":
        "Computer science frames the data flows. Business analytics informs supplier evaluation and the measures used to track progress. Political science connects those decisions to regulation and institutional accountability.",
    },
  },
  {
    slug: "the-cost-of-dreaming",
    edition: "dreaming",
    title:
      "The Cost of Dreaming: Systemic Inequality in Langston Hughes’ “Harlem”",
    date: "December 19, 2026",
    course: "ENGL 214",
    type: "Essay & presentation",
    category: categories[3],
    slides: true,
    status: "Published",
    tags: ["Langston Hughes", "Poetry", "Marxist criticism"],
    abstract:
      "A close reading of the images in “Harlem” traces a deferred dream from private disappointment to collective tension, asking how economic and racial barriers shape the possibilities of a life.",
  },
  {
    slug: "natures-will",
    edition: "nature",
    title: "Nature’s Will",
    date: "July 13, 2026",
    course: "ENGL 202",
    type: "Personal essay",
    category: categories[4],
    status: "Published",
    tags: ["Memory", "Childhood"],
    abstract:
      "A walk through a familiar park brings the narrator face to face with the child who once ran through it.",
  },
  {
    slug: "america",
    edition: "america",
    title: "America: Faith, Freedom, and the Lost Identity",
    date: "Fall 2026",
    course: "ENGL 222",
    type: "Analytical essay",
    category: categories[3],
    status: "Published",
    tags: ["American identity", "Faith", "Freedom"],
    abstract:
      "Through Rowlandson, Franklin, Hawthorne and Whitman, this essay asks how faith, individual freedom and belonging compete in American accounts of identity.",
  },
  {
    slug: "society-and-individuality",
    edition: "society",
    title: "Society vs. Individuality: The Cost of Social Expectations",
    date: "December 15, 2026",
    course: "ENGL 223",
    type: "Research paper",
    category: categories[3],
    status: "Published",
    tags: ["Social expectations", "American dream"],
    abstract:
      "A comparison of Hughes, Kincaid and Miller examines how racial inequality, gender roles and pressure to succeed narrow the choices people can imagine for themselves.",
  },
  {
    slug: "climate-justice",
    original: "POL 327 - Final Exam · Question #2",
    title: "Climate Justice: Economic Systems, Power, and Environmental Equity",
    course: "POL 32700",
    type: "Academic essay",
    category: categories[1],
    status: "Featured overview",
    tags: ["Political economy", "Public policy", "Environmental equity"],
    abstract:
      "This essay examines two climate justice slogans through the relationship between economic power and vulnerability to climate change.",
    sections: {
      "A question of power":
        "Who has a voice in setting emissions policy, and who bears the costs when it falls short? The paper argues that a technical response to climate change must also address political influence and inequality.",
      "Two readings":
        "The essay brings Stoddard et al. (2021) on mitigation policy into conversation with Thomas et al. (2018) on differential vulnerability. It uses those perspectives to question whether market-based policy alone can deliver environmental equity.",
    },
  },
  {
    slug: "price-of-living",
    edition: "time",
    title: "The Price of Living Is Time",
    date: "July 26, 2026",
    course: "ENGL 202",
    type: "Personal essay",
    category: categories[4],
    status: "Published",
    tags: ["Time", "Nostalgia"],
    abstract:
      "School mornings and adult routines slip into one another as a narrator moves between wanting to grow up and wanting to go back.",
  },
  {
    slug: "princess-goddess-heir",
    edition: "heir",
    title: "The Princess, Goddess, and Heir",
    date: "August 1, 2026",
    course: "ENGL 202",
    type: "Short fiction",
    category: categories[4],
    status: "Published",
    tags: ["Fantasy", "Identity"],
    abstract:
      "In a moonlit forest, Katerina encounters a stranger who knows her name and holds a secret about her parents.",
  },
];
export const library = records
  .filter((p) =>
    p.status === "Published"
      ? !!p.edition
      : (p.status === "Featured overview" || p.status === "Academic draft") &&
        !!p.sections,
  )
  .map((p) => {
    const work =
      p.status === "Published" && p.edition
        ? editions.works[p.edition]
        : undefined;
    const draft =
      p.status === "Academic draft" && p.slug === "data-ai-governance";
    const content = draft
      ? report.flatMap((c) => c.paragraphs).join(" ")
      : work
        ? work.body.map((row) => row.map((r) => r[0]).join("")).join(" ")
        : [p.abstract, ...Object.values(p.sections ?? {})].join(" ");
    return {
      ...p,
      original: work?.original ?? p.original,
      author: "Jay Saini",
      minutes: Math.ceil(content.trim().split(/\s+/).length / 200),
      href: draft
        ? "/publications/apple-governance.pdf"
        : work
          ? "/publications/" + p.edition + ".pdf"
          : undefined,
    };
  });
export type Entry = (typeof library)[number];
