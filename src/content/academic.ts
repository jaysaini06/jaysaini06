export const campus = "West Lafayette / Indianapolis, Indiana";
export const graduation = "May 2028";
export const programs = [
  {
    name: "Computer Science",
    degree: "B.S.",
    focus:
      "Build software and reason about how technical systems behave when many people use them at once.",
    skills: ["Java", "C", "Concurrency"],
    links: [
      ["/projects/reservations", "Concurrent reservations"],
      ["/projects/marketplace", "Distributed marketplace"],
      ["/writing/data-ai-governance", "AI risk assessments"],
    ],
  },
  {
    name: "Business Analytics & Information Management",
    degree: "B.S.",
    focus:
      "Use data to understand what people need, weigh product trade-offs and guide business decisions.",
    skills: ["SQL", "Excel", "Product discovery"],
    links: [
      ["/projects/augment", "Augment’s product scope"],
      ["/experience", "Workflow automation at HWC"],
      ["/writing/data-ai-governance", "Vendor oversight"],
    ],
  },
  {
    name: "Creative Writing",
    degree: "B.A.",
    focus:
      "Build narratives through voice and point of view, and make complex ideas easier to follow.",
    skills: ["Fiction", "Literary analysis", "Technical writing"],
    links: [
      ["/writing/the-cost-of-dreaming", "The Cost of Dreaming"],
      ["/writing/natures-will", "Nature’s Will"],
    ],
  },
  {
    name: "Political Science",
    degree: "B.A.",
    focus:
      "Examine how institutions make policy, who has power and how governance decisions affect communities.",
    skills: ["Public policy", "AI governance", "Political economy"],
    links: [
      ["/writing/data-ai-governance", "Apple’s AI governance strategy"],
      ["/writing/climate-justice", "Climate justice"],
    ],
  },
];
export const areas = [
  "Computer Science & Technology",
  "Business Analytics & Information Management",
  "Creative Writing, Literature & Communication",
  "Political Science & Governance",
  "Mathematics & Statistics",
  "Science, Humanities & General Education",
] as const;
export type Course = {
  code?: string;
  title: string;
  area: (typeof areas)[number];
  status: "Completed" | "In progress" | "Registered" | "Submission only";
  term?: string;
  featured: boolean;
};

export type PublicCourse = Pick<Course, "code" | "title" | "area" | "featured">;
export const degrees = programs.map((p) => p.degree + " " + p.name);
export const academicSummary =
  "Jay Saini is pursuing four degrees at Purdue University (" +
  degrees.join(", ") +
  "), with completion expected in " +
  graduation +
  ".";
