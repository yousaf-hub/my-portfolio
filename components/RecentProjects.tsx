"use client";

import { FaLocationArrow } from "react-icons/fa6";
import { motion, useReducedMotion } from "framer-motion";

import { projects, type Project, type ProjectLinkType } from "@/data";
import { cn } from "@/lib/utils";
import { PinContainer } from "./ui/Pin";

const cardBackground = {
  background: "rgb(4,7,29)",
  backgroundImage:
    "linear-gradient(90deg, rgba(4,7,29,1) 0%, rgba(12,14,35,1) 100%)",
};

const linkMeta: Record<
  ProjectLinkType,
  { badge: string; badgeClass: string; cta: string }
> = {
  live: {
    badge: "Live",
    badgeClass: "border-emerald-400/40 bg-emerald-400/10 text-emerald-300",
    cta: "View Live Site",
  },
  product: {
    badge: "Live product",
    badgeClass: "border-emerald-400/40 bg-emerald-400/10 text-emerald-300",
    cta: "View Product",
  },
  company: {
    badge: "Enterprise",
    badgeClass: "border-sky-400/40 bg-sky-400/10 text-sky-300",
    cta: "Company Website",
  },
  private: {
    badge: "Private",
    badgeClass: "border-white/20 bg-white/5 text-white-200",
    cta: "Private Project – Ask me for walkthrough",
  },
  "coming-soon": {
    badge: "Coming soon",
    badgeClass: "border-amber-400/40 bg-amber-400/10 text-amber-300",
    cta: "Coming Soon – Ask me for a demo",
  },
};

const Mockup =({ project }: { project: Project }) => (
  <div className="lg:min-h-[32.5rem] h-[25rem] flex items-center justify-center sm:w-96 w-[80vw]">
    <PinContainer
      title={project.link ? project.link.replace(/^https?:\/\//, "") : undefined}
      href={project.link ?? "#contact"}
    >
      <div className="relative flex items-center justify-center sm:w-96 w-[80vw] overflow-hidden h-[20vh] lg:h-[30vh] mb-6">
        <div
          className="relative w-full h-full overflow-hidden lg:rounded-3xl"
          style={{ backgroundColor: "#13162D" }}
        >
          <img src="/bg.png" alt="" aria-hidden="true" />
        </div>
        <img
          src={project.img}
          alt={`${project.title} interface mockup`}
          className="z-10 absolute bottom-0"
        />
      </div>
      <h3 className="font-bold lg:text-2xl md:text-xl text-base line-clamp-1">
        {project.title}
      </h3>
      <p className="text-sm lg:text-base text-white-100 line-clamp-2 mt-2">
        {project.context}
      </p>
    </PinContainer>
  </div>
);

const SectionLabel = ({ children }: { children: React.ReactNode }) => (
  <h4 className="text-xs uppercase tracking-widest text-purple font-semibold mb-2">
    {children}
  </h4>
);

const BulletList = ({ items }: { items: string[] }) => (
  <ul className="flex flex-col gap-1.5">
    {items.map((item) => (
      <li key={item} className="flex gap-2 text-sm md:text-base text-white-100">
        <span aria-hidden="true" className="text-purple mt-[2px]">▹</span>
        <span>{item}</span>
      </li>
    ))}
  </ul>
);

const CaseStudy = ({ project }: { project: Project }) => (
  <div
    className="rounded-3xl border border-white/[0.1] p-6 md:p-8 w-full"
    style={cardBackground}
  >
    <div className="flex flex-wrap items-center gap-2 mb-3">
      {project.featured && (
        <span className="rounded-full px-3 py-0.5 text-[11px] font-semibold border border-purple/40 bg-purple/10 text-purple">
          Featured case study
        </span>
      )}
      <span
        className={cn(
          "rounded-full px-3 py-0.5 text-[11px] font-semibold border",
          linkMeta[project.linkType].badgeClass
        )}
      >
        {linkMeta[project.linkType].badge}
      </span>
    </div>

    <p className="text-xs uppercase tracking-widest text-white-200">
      {project.company}
    </p>
    <h3 className="text-2xl md:text-3xl font-bold text-white mt-1">{project.title}</h3>
    <p className="text-white-200 mt-2 text-sm md:text-base">{project.context}</p>
    <p className="text-white text-sm font-semibold mt-3">{project.role}</p>

    <ul className="flex flex-wrap gap-2 mt-4" aria-label="Tech stack">
      {project.stack.map((tech) => (
        <li
          key={tech}
          className="rounded-lg px-2.5 py-1 text-xs bg-[#10132E] border border-white/[0.08] text-white-100"
        >
          {tech}
        </li>
      ))}
    </ul>

    <div className="mt-6">
      <SectionLabel>Key contributions</SectionLabel>
      <BulletList items={project.contributions} />
    </div>

    <details className="group mt-6" open={project.featured}>
      <summary
        className="cursor-pointer list-none flex items-center gap-2 text-sm font-semibold text-purple
          hover:text-white transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-purple rounded"
      >
        <span className="transition-transform group-open:rotate-90" aria-hidden="true">
          ▸
        </span>
        <span className="group-open:hidden">Read challenges &amp; impact</span>
        <span className="hidden group-open:inline">Hide challenges &amp; impact</span>
      </summary>
      <div className="grid sm:grid-cols-2 gap-6 mt-4">
        <div>
          <SectionLabel>Challenges solved</SectionLabel>
          <BulletList items={project.challenges} />
        </div>
        <div>
          <SectionLabel>Impact</SectionLabel>
          <BulletList items={project.impact} />
        </div>
      </div>
    </details>

    <div className="mt-7 pt-5 border-t border-white/[0.08]">
      {project.link ? (
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-purple font-semibold hover:text-white transition-colors"
        >
          {linkMeta[project.linkType].cta}
          <FaLocationArrow aria-hidden="true" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      ) : (
        <a
          href="#contact"
          className="inline-flex items-center gap-2 text-white-200 text-sm hover:text-purple transition-colors"
        >
          {linkMeta[project.linkType].cta}
          <FaLocationArrow aria-hidden="true" className="text-purple" />
        </a>
      )}
    </div>
  </div>
);

const RecentProjects = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section className="py-20" id="projects" aria-labelledby="projects-heading">
      <h1 id="projects-heading" className="heading">
        Selected <span className="text-purple">case studies</span>
      </h1>
      <p className="text-center text-white-200 mt-4 max-w-2xl mx-auto text-sm md:text-base">
        What the problem was, what I owned, and what changed as a result.
      </p>

      <div className="flex flex-col gap-16 lg:gap-24 mt-16">
        {projects.map((project, index) => (
          <motion.article
            key={project.id}
            initial={reduceMotion ? false : { opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12 items-center"
          >
            <div
              className={cn(
                "flex justify-center",
                index % 2 === 1 && "lg:order-2"
              )}
            >
              <Mockup project={project} />
            </div>
            <CaseStudy project={project} />
          </motion.article>
        ))}
      </div>
    </section>
  );
};

export default RecentProjects;
