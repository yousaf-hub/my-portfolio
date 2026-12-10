"use client";

import { motion, useReducedMotion } from "framer-motion";

import { skillCategories, type Proficiency } from "@/data";
import { cn } from "@/lib/utils";

const cardBackground = {
  background: "rgb(4,7,29)",
  backgroundImage:
    "linear-gradient(90deg, rgba(4,7,29,1) 0%, rgba(12,14,35,1) 100%)",
};

const LevelBadge = ({ level }: { level: Proficiency }) => (
  <span
    className={cn(
      "shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-semibold tracking-wide border",
      level === "Advanced" && "text-purple border-purple/40 bg-purple/10",
      level === "Intermediate" && "text-white-200 border-white/20 bg-white/5"
    )}
  >
    {level}
  </span>
);

const Skills = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section id="skills" className="w-full py-20" aria-labelledby="skills-heading">
      <h1 id="skills-heading" className="heading">
        Skills, <span className="text-purple">backed by real work</span>
      </h1>
      <p className="text-center text-white-200 mt-4 max-w-2xl mx-auto text-sm md:text-base">
        Each skill is linked to the work where I used it.
      </p>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {skillCategories.map((category, i) => (
          <motion.article
            key={category.id}
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
            className={cn(
              "group rounded-3xl border border-white/[0.1] p-6 md:p-7 flex flex-col transition-colors duration-300 hover:border-purple/40",
              category.wide && "md:col-span-2 lg:col-span-3"
            )}
            style={cardBackground}
          >
            <h2 className="text-xl md:text-2xl font-bold text-white">
              {category.title}
            </h2>
            <p className="text-white-100 text-sm mt-1 mb-5">{category.summary}</p>

            <ul
              className={cn(
                "flex flex-col gap-4",
                category.wide && "md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-x-8"
              )}
            >
              {category.skills.map((skill) => (
                <li key={skill.name}>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-semibold text-white text-sm md:text-base">
                      {skill.name}
                    </span>
                    <LevelBadge level={skill.level} />
                  </div>
                  <p className="text-xs md:text-sm text-white-200/80 mt-1 leading-relaxed">
                    {skill.context}
                  </p>
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
      </div>
    </section>
  );
};

export default Skills;
