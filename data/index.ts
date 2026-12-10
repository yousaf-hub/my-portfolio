"use client";

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

export type Proficiency = "Advanced" | "Intermediate";

export type Skill = {
  name: string;
  level: Proficiency;
  /** One short line tying the skill to real work. */
  context: string;
};

export type SkillCategory = {
  id: string;
  title: string;
  summary: string;
  skills: Skill[];
  /** Render as a full-width card (used for the learning track). */
  wide?: boolean;
};

/**
 * How a project can be viewed, which drives the badge and button label:
 * - live:        public app / login page       → "View Live Site"
 * - product:     product marketing site         → "View Product"
 * - company:     only the company site   → "Company Website"
 * - private:     internal / NDA                 → "Private Project – Ask me for walkthrough"
 * - coming-soon: not released yet               → "Coming Soon"
 */
export type ProjectLinkType = "live" | "product" | "company" | "private" | "coming-soon";

export type Project = {
  id: number;
  title: string;
  /** Company shown above the title. */
  company: string;
  /** One-line context / problem statement. */
  context: string;
  role: string;
  contributions: string[];
  stack: string[];
  challenges: string[];
  /** Results. Add concrete metrics here as they become available. */
  impact: string[];
  img: string;
  /** Public URL. Omit for private / coming-soon projects. */
  link?: string;
  linkType: ProjectLinkType;
  featured?: boolean;
};

export type WorkExperience = {
  id: number;
  role: string;
  company: string;
  period: string;
  summary: string;
  highlights: string[];
  className: string;
  thumbnail: string;
};

/* ------------------------------------------------------------------ */
/*  Navigation & about grid                                            */
/* ------------------------------------------------------------------ */

export const navItems = [
  { name: "About", link: "#about" },
  { name: "Skills", link: "#skills" },
  { name: "Projects", link: "#projects" },
  { name: "Experience", link: "#experience" },
  { name: "Contact", link: "#contact" },
];

export const gridItems = [
  {
    id: 1,
    title: "I work closely with designers and backend teams to ship clean, fast interfaces",
    description: "",
    className: "lg:col-span-3 md:col-span-6 md:row-span-4 lg:min-h-[60vh]",
    imgClassName: "w-full h-full",
    titleClassName: "justify-end",
    img: "/b1.svg",
    spareImg: "",
  },
  {
    id: 2,
    title: "Remote-first and flexible with time zone overlap",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "",
    spareImg: "",
  },
  {
    id: 3,
    title: "My tech stack",
    description: "React, Vue, Angular, Next.js, TypeScript and React Native",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-center",
    img: "",
    spareImg: "",
  },
  {
    id: 4,
    title: "5+ years building data-heavy web and mobile apps.",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "/grid.svg",
    spareImg: "/b4.svg",
  },
  {
    id: 5,
    title: "Fast dashboards on very large datasets",
    description: "What I do best",
    className: "md:col-span-3 md:row-span-2",
    imgClassName: "absolute right-0 bottom-0 md:w-96 w-60",
    titleClassName: "justify-center md:justify-start lg:justify-center",
    img: "/b5.svg",
    spareImg: "/grid.svg",
  },
  {
    id: 6,
    title: "Looking for a frontend engineer? Let's talk.",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-center md:max-w-full max-w-60 text-center",
    img: "",
    spareImg: "",
  },
];

/* ------------------------------------------------------------------ */
/*  Skills                                                             */
/* ------------------------------------------------------------------ */

export const skillCategories: SkillCategory[] = [
  {
    id: "core",
    title: "Core Frontend",
    summary: "Production apps across the three major frameworks.",
    skills: [
      {
        name: "React",
        level: "Advanced",
        context: "Top contributor to a 100K+ line React 19 security platform.",
      },
      {
        name: "Next.js",
        level: "Advanced",
        context: "SSR and static builds for production web apps.",
      },
      {
        name: "TypeScript & JavaScript",
        level: "Advanced",
        context: "Large JS codebases and typed React / React Native apps.",
      },
      {
        name: "Vue 3 & Angular",
        level: "Advanced",
        context: "EpicAI business suite in Vue 3; WizeFulfill in Angular.",
      },
    ],
  },
  {
    id: "architecture",
    title: "State & Architecture",
    summary: "New screens through configuration, not copy-paste.",
    skills: [
      {
        name: "Config & metadata-driven UIs",
        level: "Advanced",
        context: "20+ scanner pages at Armory; ~50 entities in EpicAI.",
      },
      {
        name: "Reusable component systems",
        level: "Advanced",
        context: "Shared BaseTable and filter framework used product-wide.",
      },
      {
        name: "State & data fetching",
        level: "Advanced",
        context: "URL-synced filters, request cancellation, live polling.",
      },
    ],
  },
  {
    id: "dataviz",
    title: "Data Visualization & Maps",
    summary: "Large, live datasets made readable and fast.",
    skills: [
      {
        name: "Leaflet",
        level: "Advanced",
        context: "Led the Highcharts → Leaflet migration for CEVA's map.",
      },
      {
        name: "Highcharts / Chart.js",
        level: "Advanced",
        context: "Dashboards, risk charts and reporting views.",
      },
      {
        name: "Large-dataset performance",
        level: "Advanced",
        context: "Tables from 10 to tens of thousands of rows.",
      },
    ],
  },
  {
    id: "mobile",
    title: "Mobile",
    summary: "Cross-platform apps for iOS and Android.",
    skills: [
      {
        name: "React Native + TypeScript",
        level: "Intermediate",
        context: "Core developer on MedCareAI: AI chat, voice, barcode scanning.",
      },
    ],
  },
  {
    id: "practices",
    title: "Tools & Practices",
    summary: "How I keep quality high on a team.",
    skills: [
      {
        name: "Performance optimization",
        level: "Advanced",
        context: "Fast tables, maps and dashboards on large datasets.",
      },
      {
        name: "Git, code review & CI/CD",
        level: "Advanced",
        context: "PR reviews; GitHub Actions deploys to AWS S3 + CloudFront.",
      },
      {
        name: "Agile & testing",
        level: "Intermediate",
        context: "Sprint delivery, with my own test plan for every story.",
      },
    ],
  },
  {
    id: "auth",
    title: "Auth & Security",
    summary: "Secure sign-in for security-conscious products.",
    skills: [
      {
        name: "MFA, passkeys & SSO",
        level: "Advanced",
        context: "WebAuthn, SSO, plus Google & Apple sign-in on mobile.",
      },
      {
        name: "Multi-tenant RBAC & hardening",
        level: "Intermediate",
        context: "6-role access control, route guards, input sanitizing.",
      },
    ],
  },
  {
    id: "backend",
    title: "Backend & Full-Stack",
    summary: "REST APIs end to end, so I can own a feature from database to UI.",
    wide: true,
    skills: [
      {
        name: "Node.js + Express",
        level: "Intermediate",
        context: "REST APIs with routes, controllers and validators.",
      },
      {
        name: "MongoDB + Mongoose",
        level: "Intermediate",
        context: "Atlas data models with validation, relations and indexes.",
      },
      {
        name: "Auth, validation & API testing",
        level: "Intermediate",
        context: "JWT + bcrypt, Zod validation, Jest + Supertest.",
      },
    ],
  },
];

/* ------------------------------------------------------------------ */
/*  Projects (case studies, in priority order)                         */
/* ------------------------------------------------------------------ */

export const projects: Project[] = [
  {
    id: 1,
    title: "Attack Surface Management Platform",
    company: "Armory Defense",
    context:
      "Helps security teams and MSSPs find what they expose online and fix the riskiest issues first.",
    role: "Core Frontend Engineer · 2024–2026",
    contributions: [
      "Built the shared table & filter framework behind 20+ scanner pages",
      "Delivered the Security Issues workflow end to end",
      "Built live scan progress, PDF reports and 6-role access control",
    ],
    stack: ["React 19", "JavaScript", "Vite", "WebAuthn", "AWS"],
    challenges: [
      "Results range from 10 to tens of thousands of rows: switched between server paging and instant client filtering",
      "New scanners ship often: each page is configuration, not a hand-built screen",
    ],
    impact: [
      "Top frontend contributor: ~44% of all commits",
      "20+ scanners on one consistent, multi-tenant UI",
    ],
    img: "/project-asm.svg",
    link: "https://www.armorydefense.com/",
    linkType: "product",
    featured: true,
  },
  {
    id: 2,
    title: "Real-Time Logistics Network Map",
    company: "Shispare · for CEVA Logistics",
    context: "A live map of agents, stations and hubs across a US logistics network.",
    role: "Frontend Developer",
    contributions: [
      "Led the migration from Highcharts to Leaflet",
      "Built status-coloured marker clustering",
      "Added daily status forms, site history and Excel export",
    ],
    stack: ["React", "Leaflet", "Highcharts"],
    challenges: [
      "Keeping a map with many sites readable at every zoom level",
      "Migrating the map without disrupting daily operations",
    ],
    impact: [
      "Network status readable at a glance",
      "Daily reporting and export in one tool",
    ],
    img: "/project-logistics.svg",
    link: "https://www.cevalogistics.com/en",
    linkType: "company",
  },
  {
    id: 3,
    title: "WizeFulfill Warehouse Management System",
    company: "Shispare",
    context: "Warehouse software for inventory, receiving, picking and shipping.",
    role: "Frontend Developer (Angular)",
    contributions: ["Built Angular screens across core warehouse workflows"],
    stack: ["Angular", "TypeScript"],
    challenges: ["Data-dense screens that warehouse staff use all day"],
    impact: ["Shipped features across receiving, picking and shipping"],
    img: "/project-wms.svg",
    link: "https://wizefulfill.com/",
    linkType: "product",
  },
  {
    id: 4,
    title: "Sellomate",
    company: "Shispare",
    context: "An e-commerce platform where sellers run their online business.",
    role: "Frontend Developer",
    contributions: ["Built frontend features for the seller web app"],
    stack: ["E-commerce"],
    challenges: ["Keeping a growing seller dashboard consistent"],
    impact: ["Features shipped on a live platform"],
    img: "/project-sellomate.svg",
    link: "https://app.sellomate.com/users/login",
    linkType: "live",
  },
  {
    id: 5,
    title: "EpicAI Business Suite",
    company: "Awayr",
    context: "Accounting, invoicing, CRM, payroll and calendars in one multi-tenant app.",
    role: "Frontend Developer (Vue 3)",
    contributions: [
      "Built the metadata-driven listing & form engines",
      "Built invoicing with PDF export, payroll and calendars",
    ],
    stack: ["Vue 3", "PDF export"],
    challenges: ["Supporting dozens of entities without hand-building every screen"],
    impact: ["~50 entities powered by one set of engines"],
    img: "/project-epicai.svg",
    linkType: "private",
  },
  {
    id: 6,
    title: "Inspection & Testing System",
    company: "Awayr · for BHK",
    context: "Replaced paper inspection forms with a digital workflow.",
    role: "Frontend Developer (Vue 2)",
    contributions: ["Built inspection forms, test results and report generation"],
    stack: ["Vue 2"],
    challenges: ["Many form and test types in one consistent UI"],
    impact: ["Inspections and reports in one digital workflow"],
    img: "/project-bhk.svg",
    link: "https://www.bhkinc.com/",
    linkType: "company",
  },
  {
    id: 7,
    title: "MedCareAI Mobile App",
    company: "MedCareAI",
    context: "A health app to manage medication and find nearby care.",
    role: "Core developer · 5-person team",
    contributions: [
      "Built AI chat with voice input",
      "Built barcode medication entry and reminders",
      "Added Google & Apple sign-in and a nearby-care map",
    ],
    stack: ["React Native", "TypeScript", "Google Places"],
    challenges: ["Consistent native behaviour on iOS and Android from one codebase"],
    impact: ["iOS and Android from a single TypeScript codebase"],
    img: "/project-medcare.svg",
    linkType: "private",
  },
];

/* ------------------------------------------------------------------ */
/*  Testimonials / companies (empty: section hides itself)             */
/* ------------------------------------------------------------------ */

export const testimonials: {
  quote: string;
  name: string;
  title: string;
}[] = [];

export const companies: {
  id: number;
  name: string;
  img: string;
  nameImg: string;
}[] = [];

/* ------------------------------------------------------------------ */
/*  Experience (newest first)                                          */
/* ------------------------------------------------------------------ */

export const workExperience: WorkExperience[] = [
  {
    id: 1,
    role: "Software Engineer",
    company: "Armory Defense",
    period: "2024 – 2026",
    summary:
      "Main frontend engineer and top contributor (~44% of 5,676 commits) on a 100K+ line React app for an attack surface management SaaS.",
    highlights: [
      "Built the BaseTable + filter framework behind 20+ config-driven scanner pages",
      "Delivered the Security Issues workflow end to end, plus jsPDF executive reports",
      "Hybrid server/client data layer with live-scan polling and request cancellation",
      "6-role multi-tenant RBAC; MFA, WebAuthn, SSO, Jira and API-key integrations",
    ],
    className: "md:col-span-2",
    thumbnail: "/exp1.svg",
  },
  {
    id: 2,
    role: "React Native Developer",
    company: "MedCareAI",
    period: "2025",
    summary: "One of the main developers on a 5-person team building a cross-platform health app.",
    highlights: [
      "AI chat with voice input and barcode medication entry",
      "Google/Apple sign-in, maps and subscriptions on iOS and Android",
    ],
    className: "md:col-span-2",
    thumbnail: "/exp4.svg",
  },
  {
    id: 3,
    role: "Frontend Developer",
    company: "Shispare",
    period: "2022 – 2024",
    summary: "Data visualization and enterprise frontends for logistics and e-commerce products.",
    highlights: [
      "Led the Highcharts → Leaflet migration of a real-time logistics map",
      "Contributed to WizeFulfill (Angular) and the Sellomate e-commerce platform",
      "React Native development and bug fixing on mobile apps",
    ],
    className: "md:col-span-2",
    thumbnail: "/exp2.svg",
  },
  {
    id: 4,
    role: "Frontend Developer",
    company: "Awayr",
    period: "2021 – 2022",
    summary: "Vue frontends for a business suite and an inspection system.",
    highlights: [
      "Built metadata-driven listing & form engines behind ~50 entities",
      "Delivered invoicing, payroll, calendar and inspection modules",
    ],
    className: "md:col-span-2",
    thumbnail: "/exp3.svg",
  },
];

/* ------------------------------------------------------------------ */
/*  Contact, highlights, services                                      */
/* ------------------------------------------------------------------ */

export const socialMedia = [
  {
    id: 1,
    name: "LinkedIn",
    img: "/link.svg",
    link: "https://www.linkedin.com/in/yousaf-iqbal-078654142",
  },
  {
    id: 2,
    name: "Email",
    img: "/mail.svg",
    link: "mailto:yousafiqbal876@gmail.com",
  },
];

export const highlights = [
  { value: "5+", label: "years shipping production frontends" },
  { value: "20+", label: "config-driven scanner pages built" },
  { value: "5,400+", label: "hours tracked on remote projects" },
];

export const services = [
  {
    id: 1,
    title: "Web apps & dashboards",
    des: "Fast, responsive web apps and admin dashboards built with React, Next.js and TypeScript.",
  },
  {
    id: 2,
    title: "Data visualization & maps",
    des: "Interactive charts, graphs and maps (Chart.js, Highcharts, Leaflet) that make complex data easy to read.",
  },
  {
    id: 3,
    title: "Mobile apps",
    des: "Cross-platform iOS and Android apps with React Native, from the first screen to release.",
  },
  {
    id: 4,
    title: "Performance & improvements",
    des: "Speeding up slow pages, refactoring legacy code and shipping new features in existing codebases.",
  },
];
