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

export const projects = [
  {
    id: 1,
    title: "Attack Surface Management Platform",
    des: "React frontend for a multi-tenant External Attack Surface Management SaaS: 20+ config-driven scanner pages, a risk-scored Security Issues workflow, attack-surface graph, client-side PDF reports, and MFA, passkey and SSO sign-in.",
    img: "/project-asm.svg",
    iconLists: ["/re.svg"],
    link: "https://armorydefense.com",
  },
  {
    id: 2,
    title: "Real-Time Logistics Network Map",
    des: "Live status of a US logistics network (agents, stations, hubs) on a Leaflet map with status-coloured clusters, daily status forms, site history and Excel export. I led the migration from Highcharts to Leaflet. Private enterprise project.",
    img: "/project-logistics.svg",
    iconLists: ["/re.svg"],
    link: "https://www.cevalogistics.com/en",
  },
  {
    id: 3,
    title: "WizeFulfill Warehouse Management System",
    des: "Warehouse management system for 3PLs and fulfillment operations, covering inventory, receiving, picking and shipping workflows. I contributed to the Angular frontend for about 6 months.",
    img: "/project-wms.svg",
    iconLists: ["/angular.svg"],
    link: "https://wizefulfill.com/",
  },
  {
    id: 5,
    title: "EpicAI Business Suite",
    des: "Multi-tenant Vue 3 suite for accounting, invoicing, CRM, payroll and calendars with a desktop-style windowed UI. I built the metadata-driven listing and form engines behind about 50 entities, and invoicing with PDF export.",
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
    link: "https://www.bhkinc.com/",
  },
  {
    id: 6,
    title: "MedCareAI Mobile App",
    des: "React Native + TypeScript health app for iOS and Android: AI chat with voice input, barcode medication entry and reminders, Google and Apple sign-in, and a nearby-care map with Google Places.",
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
    desc: "Core frontend engineer on a 100K+ line React app for a multi-tenant cybersecurity SaaS: shared table and filter framework, Security Issues workflow, 20+ scanner pages, live scan progress, PDF reports and secure auth flows.",
    className: "md:col-span-2",
    thumbnail: "/exp1.svg",
  },
  {
    id: 2,
    title: "Frontend Developer - Shispare (2022-2024)",
    desc: "Built a real-time logistics status map and led its migration from Highcharts to Leaflet with clustering, and worked on WizeFulfill (Angular) and the Sellomate e-commerce platform.",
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
    title: "MedCareAI - React Native Developer (2025)",
    desc: "One of two main developers on a 5-person team building a cross-platform health app: AI chat with voice input, Google/Apple sign-in, barcode scanning, maps and subscriptions.",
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