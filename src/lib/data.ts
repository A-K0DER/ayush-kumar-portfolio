export const profile = {
  name: "Ayush Kumar",
  role: "Software Engineer",
  location: "Gurgaon, India",
  email: "ayushk199923@gmail.com",
  phone: "+91 9740700567",
  linkedin: "https://www.linkedin.com/in/ayush-kumar-64243a1ab/",
  linkedinLabel: "linkedin.com/in/ayush-kumar",
  github: "https://github.com/A-K0DER",
  githubLabel: "github.com/A-K0DER",
  summary:
    "Software engineer with 4+ years building distributed systems at scale. Most recently led Mrsool's search migration from Algolia to in-house Elasticsearch, saving ~$200K/year and lifting conversion 8-10%. Strongest in Go, Ruby on Rails, and search/data infrastructure.",
  focus: ["distributed systems", "search infra", "Go", "Elasticsearch", "Redis", "Kafka"],
  status: "building at Mrsool",
};

export const stats = [
  { value: "$200K", unit: "/yr", label: "infra cost cut migrating Algolia to Elasticsearch" },
  { value: "8–10", unit: "%", label: "conversion lift from new search" },
  { value: "10K+", unit: "", label: "concurrent requests handled by Go demand-control service" },
  { value: "4+", unit: "yrs", label: "shipping distributed systems" },
  { value: "$400K", unit: "", label: ".NET data sync platform for Oslo Municipality" },
  { value: "70", unit: "%", label: "faster UI dev via Angular + Kendo UI library" },
] as const;

export type Tag = "MIGRATION" | "INFRA" | "PLATFORM" | "AI" | "LEAD" | "PERF";

export interface Role {
  company: string;
  title: string;
  start: string;
  end: string;
  location?: string;
  bullets: { tag: Tag; text: string }[];
}

export const experience: Role[] = [
  {
    company: "Mrsool",
    title: "Software Development Engineer 2",
    start: "Dec 2024",
    end: "present",
    bullets: [
      {
        tag: "MIGRATION",
        text: "Migrated search from Algolia to an in-house Elasticsearch platform — search APIs in Go, data sync pipelines in Ruby on Rails. Removed a third-party dependency, cut annual operating cost by ~$200K, and improved conversion 8–10% while keeping search low-latency and highly available.",
      },
      {
        tag: "INFRA",
        text: "Built a real-time demand control microservice in Go and Redis to regulate order flow during peak traffic and prevent outages. Designed REST APIs for 10K+ concurrent requests and added observability with Prometheus, Grafana, Loki, and Datadog for zero-downtime deploys and fast incident response.",
      },
      {
        tag: "PLATFORM",
        text: "Developed reusable code libraries to speed up future feature delivery and reduce time-to-market for new development work.",
      },
    ],
  },
  {
    company: "Framsikt AS",
    title: "Software Developer",
    start: "Aug 2022",
    end: "Dec 2024",
    bullets: [
      {
        tag: "AI",
        text: "Integrated OpenAI models into a micro-frontend architecture, enabling AI-driven user interactions across multiple backend applications — led the full integration from API design to frontend implementation.",
      },
      {
        tag: "PLATFORM",
        text: "Built and published an Angular 17 + Kendo UI component library as an internal npm package, cutting UI development time 70% and becoming the org-wide standard.",
      },
      {
        tag: "LEAD",
        text: "Contributed to backend architecture and led sprint execution for a $400K government-scale data synchronization platform serving Oslo Municipality, achieving 99.9% uptime with secure, fault-tolerant data exchange.",
      },
      {
        tag: "MIGRATION",
        text: "Spearheaded backend migration from .NET Framework to .NET 6 and redesigned the architecture with modern patterns — 95% performance improvement, enhanced scalability for 2x user growth.",
      },
    ],
  },
];

export const skills = {
  languages: ["Go", "C/C++", "Ruby", "C#", "TypeScript", "JavaScript", "Python", "Claude Code", "Cursor"],
  backend: [".NET", "Angular", "Ruby on Rails", "Kendo UI"],
  data: ["Elasticsearch", "OpenSearch", "Redis", "MSSQL", "MongoDB", "Kafka"],
  infra: ["Docker", "Kubernetes", "AWS", "Azure", "Prometheus", "Grafana", "Loki", "Datadog"],
};

export const education = {
  degree: "B.Tech",
  school: "Dr. A.P.J. Abdul Kalam Technical University",
  location: "Lucknow, India",
  date: "Jul 2022",
};
