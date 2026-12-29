import { degrees, graduation, academicSummary } from "./academic";
export const profile = {
  name: "Jay Saini",
  intro:
    "I'm Jay Saini, a multidisciplinary Purdue University student exploring the intersection of software engineering, business analytics, creative writing, and political science.",
  school: "Purdue University",
  studies: degrees,
  graduation,
  academicSummary,
  location: "Noblesville, Indiana",
  portrait: undefined as
    undefined | { src: string; alt: string; width: number; height: number },
  interests:
    "AI technology adoption, creative writing, interactive storytelling, and hardware and software ecosystems",
  story: [
    "At Purdue, I study how software works, how businesses use data, how stories shape our choices, and how institutions govern technology.",
    "Working with PowerShell and VBA at HWC Engineering gave me a practical place to start. I could look at a repeated task and ask which steps really needed a person.",
    "With Augment, I’m starting from a local need. How could a neighbor looking for food assistance find the people offering it?",
    "I want to bring that curiosity to software engineering and product management. Creative writing helps me think about the person on the other side of the screen.",
  ],
  links: {
    GitHub: "https://github.com/jaysaini06",
    LinkedIn: "https://www.linkedin.com/in/jaysaini06/",
    Email: "mailto:imjaysaini@gmail.com",
  } as Record<"GitHub" | "LinkedIn" | "Email", string>,
};
export const disciplines = [
  [
    "Software Engineering",
    "I use code to turn repeated steps into tools, from provisioning scripts to the web interfaces I’m exploring with Augment.",
  ],
  [
    "Product Management",
    "I start with who needs help and what they need to do. For Augment, that means narrowing the first release to three kinds of assistance.",
  ],
  [
    "Business Analytics & Creativity",
    "I look for patterns in data and use storytelling to make them clear. Both help me explain why a change matters.",
  ],
] as const;
export const skills = {
  "Programming & scripting": [
    "Java",
    "Python",
    "C++",
    "SQL",
    "PowerShell",
    "VBA",
    "Bash",
    "HTML/CSS",
  ],
  Development: [
    "C",
    "TypeScript",
    "Next.js",
    "Tailwind CSS",
    "Supabase",
    "PostgreSQL",
  ],
  "Developer tools": [
    "Git",
    "GitHub",
    "JUnit",
    "Java RMI",
    "Jira",
    "VS Code",
    "IntelliJ IDEA",
  ],
  "AI development": ["OpenAI Codex", "ChatGPT", "GitHub Copilot"],
  "Software & systems": [
    "Object-Oriented Programming",
    "Multithreading",
    "Concurrency",
    "Distributed Systems",
    "Automated Testing",
    "System Administration",
  ],
  "Technical practices": [
    "Root-Cause Analysis",
    "Technical Documentation",
    "Troubleshooting",
    "Process Automation",
    "Requirements Assessment",
  ],
  "Product & business": [
    "Product Discovery",
    "User Research",
    "Requirements Gathering",
    "Backlog Prioritization",
    "Agile/Scrum",
    "Business Analytics",
    "Competitive Analysis",
  ],
  "Analytics & productivity": [
    "Excel",
    "Data Modeling",
    "Notion",
    "Canva",
    "Microsoft Suite",
  ],
};
export type Position = {
  company: string;
  title: string;
  location: string;
  dates: string;
  overview: string;
  details: string[];
  tools?: string[];
  workflow?: string[];
  stages?: string[];
  outcome?: string;
  operations?: string[];
  group?: string;
  verification: "Owner supplied";
};
export const roles: Position[] = [
  {
    verification: "Owner supplied",
    company: "HWC Engineering",
    title: "Information Technology Intern",
    location: "Indianapolis, Indiana · Hybrid",
    dates: "June 2026 – August 2026",
    overview: "Turning repetition into automation.",
    workflow: [
      "System configuration",
      "PowerShell + VBA",
      "Software deployment",
    ],
    stages: ["Identify friction", "Build automation", "Standardize workflows"],
    details: [
      "I wrote PowerShell and VBA scripts to automate system configuration and software deployment, standardizing how the team provisioned devices.",
      "Diagnosed hardware and software issues on enterprise laptops, repaired and upgraded components, and resolved network and software settings for remote and hybrid employees.",
      "Documented troubleshooting procedures and automation scripts.",
    ],
    operations: [
      "Identified friction in hybrid teams’ workflows and automated recurring business tasks.",
      "Wrote plain-language operating procedures and troubleshooting guides. Prioritized and managed IT requests across teams.",
    ],
    tools: ["PowerShell", "VBA", "NinjaOne", "Jira"],
  },
  {
    verification: "Owner supplied",
    group: "Best Buy",
    company: "Best Buy / Geek Squad",
    title: "Geek Squad Consultation Agent",
    location: "Noblesville, Indiana · On-site",
    dates: "July 2025 – July 2026",
    overview:
      "Diagnosing device failures and helping clients understand the fix.",
    details: [
      "Evaluated, troubleshot and repaired consumer electronics, tracing failures to their hardware or software causes.",
      "Explained technical steps, device features, cybersecurity and preventive maintenance in everyday language.",
      "Maintained service records, diagnostic logs and repair documentation under company procedures and data security standards.",
    ],
  },
  {
    verification: "Owner supplied",
    group: "Best Buy",
    company: "Best Buy",
    title: "Sales Advisor",
    location: "Noblesville, Indiana · On-site",
    dates: "July 2024 – July 2025",
    overview:
      "Helped more than 500 customers understand computing components and technology ecosystems.",
    details: [
      "Asked customers about their software, workloads and performance needs to recommend hardware that fit their priorities.",
      "Demonstrated Microsoft Copilot and Apple Intelligence and explained the value of devices from major manufacturers.",
      "Managed point-of-sale transactions.",
    ],
  },
  {
    verification: "Owner supplied",
    company: "Automacy AI",
    title: "Data Operations Analyst Intern",
    location: "Toronto, Canada · Remote",
    dates: "June 2020 – February 2022",
    overview:
      "Standardized records across thousands of client data points in Notion and Excel.",
    outcome: "Reduced duplicate entries to 0%.",
    details: [
      "Performed data quality checks and weekly integrity audits to support accurate internal reporting and decision-making.",
    ],
    tools: ["Notion", "Excel"],
  },
];
export const categories = [
  "Software Engineering",
  "Product",
  "Automation",
  "Other",
] as const;
export type Project = {
  productSummary?: string;
  slug: string;
  title: string;
  role: string;
  dates?: string;
  summary: string;
  status: string;
  categories: (typeof categories)[number][];
  stack: string[];
  planned?: boolean;
  github?: string;
  diagram: string[];
  capabilities?: {
    name: string;
    status: "Planned" | "Implemented" | "Unconfirmed";
  }[];
  engineering: Record<string, string>;
  product: Record<string, string>;
  screenshots?: { src: string; alt: string; width: number; height: number }[];
};
export const projects: Project[] = [
  {
    slug: "augment",
    productSummary:
      "As founder and developer, I’m defining how residents can find local assistance and how providers can verify resources.",
    title: "Augment",
    role: "Founder and Developer",
    dates: "November 2026 – Present",
    status: "In development",
    categories: ["Software Engineering", "Product"],
    summary:
      "A community platform designed to help residents find verified food assistance, education and volunteering resources.",
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "PostgreSQL",
      "Git",
    ],
    planned: true,
    diagram: [
      "Responsive interface",
      "Resource discovery",
      "Supabase + PostgreSQL",
    ],
    capabilities: [
      "Responsive interfaces",
      "Resource discovery",
      "City-based filtering",
      "Relational database design",
      "Row-Level Security",
      "Resource verification and publishing controls",
    ].map((name) => ({ name, status: "Unconfirmed" })),
    engineering: {
      Architecture:
        "The design pairs a Next.js interface with PostgreSQL through Supabase. The scope includes relational data modeling and Row-Level Security to control access.",
      "Development process":
        "I use Git and AI-assisted engineering and debugging.",
    },
    product: {
      "Local needs":
        "How can residents find help nearby and know that a listing has been checked? I’m defining the product around that question for Noblesville, Fishers, Carmel and Indianapolis.",
      "First release":
        "I’m prioritizing food assistance, education and volunteering. The design connects city-based discovery for residents with a controlled review process before resources are published.",
    },
  },
  {
    slug: "reservations",
    productSummary:
      "I led a five-person team, defining booking requirements, assigning work and coordinating debugging sessions.",
    title: "Multi-Threaded Restaurant Reservation System",
    role: "Product Lead & Developer",
    dates: "December 2025",
    status: "Team project",
    categories: ["Software Engineering", "Product"],
    summary:
      "A Java backend for simultaneous reservation requests, built by a five-person engineering team.",
    stack: ["Java", "Git", "Multithreading", "Concurrency", "Synchronization"],
    diagram: [
      "Simultaneous requests",
      "Synchronization",
      "Shared reservations",
    ],
    engineering: {
      "Shared state":
        "Multiple booking requests can reach the same resource at once. I worked on a concurrent backend using synchronization to protect shared resources and prevent race conditions.",
      "Team workflow":
        "We used Git branches, merges and code reviews to integrate changes.",
    },
    product: {
      Requirements:
        "I defined the project scope and concurrency requirements around simultaneous bookings.",
      "Leading the team":
        "As product lead on a five-person team, I set milestones, delegated tasks and facilitated standups and debugging sessions. I coordinated feature completion ahead of deadlines.",
    },
  },
  {
    slug: "marketplace",
    productSummary:
      "I defined auction requirements and validated user journeys against synchronized state and transaction edge cases.",
    title: "Distributed Real-Time Marketplace System",
    role: "Product Manager & Developer",
    dates: "April 2025",
    status: "Implemented",
    categories: ["Software Engineering", "Product"],
    summary:
      "A distributed Java auction system with synchronized application state and remote service interfaces.",
    stack: ["Java", "Java RMI", "JUnit"],
    diagram: ["Java client", "Remote Method Invocation", "Server services"],
    engineering: {
      "Client and server":
        "The Java client-server application uses Remote Method Invocation with modular User and Product service interfaces. State synchronization keeps the application consistent.",
      Testing:
        "Automated JUnit tests covered transaction logic, edge cases and data integrity.",
    },
    product: {
      "Auction requirements":
        "I defined requirements for a distributed auction experience, balancing state synchronization with what clients see as they interact.",
      Validation:
        "I checked user journeys and edge cases and maintained technical specifications and architecture documentation.",
    },
  },
  {
    slug: "portfolio",
    title: "Personal Portfolio",
    role: "Developer & Designer",
    status: "Implemented locally",
    categories: ["Software Engineering", "Other"],
    summary:
      "A responsive portfolio that lets readers prioritize engineering decisions or product work.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Motion"],
    diagram: ["Typed content", "React components", "Next.js routes"],
    engineering: {
      "Content architecture":
        "TypeScript records drive App Router pages, gallery filters and case studies. A projected SVG trefoil responds to pointer movement through Motion.",
      "Accessibility and testing":
        "I used AI-assisted development and Playwright checks for responsive layouts, keyboard interactions and reduced motion. Automated axe scans check for accessibility issues.",
    },
    product: {
      "Recruiter experience":
        "Engineering and product readers can change the order of case study sections without losing the other perspective. The selected emphasis carries through the site.",
    },
  },
];

export const routesByFocus = [
  {
    intro:
      "Explore the engineering behind Augment, two concurrent Java systems and device provisioning at HWC.",
    links: [
      ["/projects/augment", "Augment architecture"],
      ["/projects/reservations", "Thread safety"],
      ["/projects/marketplace", "Distributed Java"],
      ["/experience", "HWC automation"],
      ["/education#program-0", "Computer Science"],
      ["/about#skills", "Technical skills"],
    ],
  },
  {
    intro:
      "Explore how I define product requirements, lead teams and communicate decisions about technology.",
    links: [
      ["/projects/augment", "Founding Augment"],
      ["/projects/reservations", "Team leadership"],
      ["/projects/marketplace", "Auction requirements"],
      ["/experience", "Workflow optimization"],
      ["/education#program-1", "Business analytics"],
      ["/writing/data-ai-governance", "AI governance"],
      ["/about#skills", "Product skills"],
    ],
  },
] as const;
