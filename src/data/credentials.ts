export const categories = ["AI & ML", "Software Engineering", "Data Science", "Cloud Computing", "Networking"] as const;

export type Credential = {
  title: string;
  issuer: string;
  organization?: string;
  instructor?: string;
  duration?: string;
  completed?: { label: string; date: string };
  category: typeof categories[number];
  type: "Job simulation" | "Course completion" | "Foundations certificate" | "Course badge";
  preview: string;
  skills?: readonly string[];
  asset?: { src: string; kind: "certificate" | "badge" };
  verify?: string;
  featured?: boolean;
};

export const credentials: readonly Credential[] = [
  {
    title: "Coding: Development & Advanced Engineering Job Simulation",
    organization: "Accenture",
    issuer: "Forage",
    completed: { label: "November 22, 2024", date: "2024-11-22" },
    category: "Software Engineering",
    type: "Job simulation",
    preview: "Practical software engineering tasks in a Forage job simulation.",
    skills: ["Object-Oriented Programming", "Code Refactoring", "Continuous Integration", "Agile Planning"],
    asset: { src: "/certificates/accenture-engineering.webp", kind: "certificate" },
    featured: true,
  },
  {
    title: "Build Autonomous AI Agents From Scratch With Python",
    issuer: "Udemy",
    instructor: "Hasan Aboul Hasan",
    duration: "1 hour",
    completed: { label: "September 25, 2026", date: "2026-09-25" },
    category: "AI & ML",
    type: "Course completion",
    preview: "Building autonomous AI agents from scratch using Python.",
    asset: { src: "/certificates/udemy-agents.webp", kind: "certificate" },
    verify: "https://ude.my/UC-63c88751-1b51-48d5-8968-e9b73f906930",
    featured: true,
  },
  {
    title: "Google Cloud Computing Foundations Certificate",
    issuer: "Google Cloud",
    category: "Cloud Computing",
    type: "Foundations certificate",
    preview: "Foundations of cloud computing and core Google Cloud concepts.",
    asset: { src: "/certificates/google-cloud.png", kind: "badge" },
    verify: "https://www.credly.com/badges/254bc540-161e-43d3-851f-04468f0f2463/public_url",
    featured: true,
  },
  {
    title: "Data Analytics and Visualization Job Simulation",
    organization: "Accenture",
    issuer: "Forage",
    completed: { label: "November 16, 2024", date: "2024-11-16" },
    category: "Data Science",
    type: "Job simulation",
    preview: "Prepared and modeled data, then used visual storytelling to present findings to a simulated client.",
    skills: ["Data Cleaning", "Data Modeling", "Data Visualization", "Storytelling", "Client Presentation"],
    asset: { src: "/certificates/accenture-data.webp", kind: "certificate" },
    featured: true,
  },
  {
    title: "Solutions Architecture Job Simulation",
    organization: "AWS",
    issuer: "Forage",
    completed: { label: "November 22, 2024", date: "2024-11-22" },
    category: "Cloud Computing",
    type: "Job simulation",
    preview: "Designed a scalable hosting architecture in a Forage job simulation.",
    skills: ["Scalable Hosting Architecture"],
    asset: { src: "/certificates/aws-architecture.webp", kind: "certificate" },
    featured: true,
  },
  {
    title: "Cisco CCNA: Switching, Routing, and Wireless Essentials",
    issuer: "Cisco",
    category: "Networking",
    type: "Course badge",
    preview: "Network switching, routing and wireless essentials.",
    asset: { src: "/certificates/cisco-switching.png", kind: "badge" },
    verify: "https://www.credly.com/badges/5fb0c6c0-913b-401c-8751-6b2c3b68a68d/public_url",
    featured: true,
  },
  {
    title: "Generative AI for Beginners: Fundamentals, Tools & Prompts",
    issuer: "Udemy",
    instructor: "Data Universe",
    duration: "3.5 hours",
    completed: { label: "September 25, 2026", date: "2026-09-25" },
    category: "AI & ML",
    type: "Course completion",
    preview: "Generative AI fundamentals, tools and prompting.",
    asset: { src: "/certificates/udemy-gen-ai.webp", kind: "certificate" },
    verify: "https://ude.my/UC-9b7c1428-5a3d-42dd-b627-5192e56884ea",
  },
  {
    title: "Cisco CCNA: Introduction to Networks",
    issuer: "Cisco",
    category: "Networking",
    type: "Course badge",
    preview: "Networking fundamentals covered in Cisco’s introductory CCNA curriculum.",
    asset: { src: "/certificates/cisco-networking.png", kind: "badge" },
    verify: "https://www.credly.com/badges/afc94714-eb1d-47ba-a384-f92300c0b924/public_url",
  },
  {
    title: "Cisco Introduction to Cybersecurity",
    issuer: "Cisco",
    category: "Networking",
    type: "Course badge",
    preview: "Common cyber threats and the basics of protecting systems and data.",
    asset: { src: "/certificates/cisco-cybersecurity.png", kind: "badge" },
    verify: "https://www.credly.com/badges/6d8aaa82-615a-4b1b-9b86-cdda0331774d/public_url",
  },
];
