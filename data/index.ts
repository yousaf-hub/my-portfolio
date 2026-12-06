"use client";
export const navItems = [
  { name: "About", link: "#about" },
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
    description: "React, Next.js, TypeScript, React Native and Node.js",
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

export const projects = [
  {
    id: 1,
    title: "Attack Surface Management Platform",
    des: "Multi-tenant cybersecurity SaaS. Risk-scored issues module, 20+ config-driven scanner pages, attack-surface graph, reports and secure sign-in (MFA, passkeys, SSO). Private project.",
    img: "/project-asm.svg",
    iconLists: ["/re.svg"],
    link: "#contact",
  },
  {
    id: 2,
    title: "Real-Time Logistics Visibility Platform",
    des: "Air-freight tracking with a dashboard builder, KPI cards, live Excel export notifications and a Leaflet map with marker clustering. Private enterprise project.",
    img: "/project-logistics.svg",
    iconLists: ["/re.svg"],
    link: "#contact",
  },
  {
    id: 3,
    title: "WizeFulfill Warehouse Management System",
    des: "Warehouse management system for 3PLs and fulfillment operations, covering inventory, receiving, picking and shipping workflows. I contributed to the Angular frontend for about 6 months.",
    img: "/project-wms.svg",
    iconLists: ["/angular.svg"],
    link: "#contact",
  },
  {
    id: 5,
    title: "EpicAI Business Suite",
    des: "Vue 3 suite for accounting, invoicing, CRM and payroll with a windowed UI and a metadata-driven engine powering about 50 entities.",
    img: "/project-epicai.svg",
    iconLists: ["/vue.svg"],
    link: "#contact",
  },
  {
    id: 4,
    title: "Inspection & Testing System",
    des: "Vue 2 app for an electrical services company to manage inspection forms, record test results and generate inspection and test reports.",
    img: "/project-bhk.svg",
    iconLists: ["/vue.svg"],
    link: "#contact",
  },
  {
    id: 6,
    title: "MedCareAI Mobile App",
    des: "React Native health app with AI chat and voice input, medication reminders with barcode scanning, and a nearby providers map.",
    img: "/project-medcare.svg",
    iconLists: ["/re.svg"],
    link: "#contact",
  },
];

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

export const workExperience = [
  {
    id: 1,
    title: "Software Engineer - Armory Defense (2024-2026)",
    desc: "Built the React frontend of a multi-tenant cybersecurity SaaS, including large-dataset performance, reports and secure auth flows, with Node.js API integration.",
    className: "md:col-span-2",
    thumbnail: "/exp1.svg",
  },
  {
    id: 2,
    title: "Frontend Developer - Shispare (2022-2024)",
    desc: "Built real-time logistics dashboards, led a map migration to Leaflet, and worked on WizeFulfill (Angular) and the Sellomate e-commerce platform.",
    className: "md:col-span-2",
    thumbnail: "/exp2.svg",
  },
  {
    id: 3,
    title: "Frontend Developer - Awayr (2021-2022)",
    desc: "Built a Vue 3 business suite and its metadata-driven UI engine, plus invoicing, payroll and calendar modules. Also built a Vue 2 inspection and testing system for an electrical services company.",
    className: "md:col-span-2",
    thumbnail: "/exp3.svg",
  },
  {
    id: 4,
    title: "MedCareAI - Personal project (2025)",
    desc: "Built a cross-platform health app for iOS and Android with AI chat, barcode scanning and subscriptions.",
    className: "md:col-span-2",
    thumbnail: "/exp4.svg",
  },
];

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
  "5+ years of experience",
  "5,400+ hours tracked on remote projects (TopTracker)",
  "20+ config-driven scanner pages built",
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
    des: "Speeding up slow pages, cleaning up existing code and adding features to an app you already have.",
  },
];