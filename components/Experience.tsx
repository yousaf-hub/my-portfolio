import React from "react";

import { workExperience } from "@/data";
import { Button } from "./ui/MovingBorders";

// Fixed per-card durations (instead of Math.random during render) avoid
// server/client hydration mismatches while keeping the borders out of sync.
const borderDurations = [14000, 17000, 12000, 19000];

const Experience = () => {
  return (
    <section id="experience" className="py-20 w-full">
      <h1 className="heading">
        My <span className="text-purple">work experience</span>
      </h1>

      <div className="w-full mt-12 grid lg:grid-cols-4 grid-cols-1 gap-10">
        {workExperience.map((card, i) => (
          <Button
            key={card.id}
            as="div"
            duration={borderDurations[i % borderDurations.length]}
            borderRadius="1.75rem"
            style={{
              background: "rgb(4,7,29)",
              backgroundColor:
                "linear-gradient(90deg, rgba(4,7,29,1) 0%, rgba(12,14,35,1) 100%)",
              borderRadius: `calc(1.75rem* 0.96)`,
            }}
            className="flex-1 text-black dark:text-white border-neutral-200 dark:border-slate-800"
          >
            <div className="flex lg:flex-row flex-col lg:items-start p-3 py-6 md:p-5 lg:p-10 gap-2 w-full">
              <img
                src={card.thumbnail}
                alt=""
                aria-hidden="true"
                className="lg:w-32 md:w-20 w-16"
              />
              <div className="lg:ms-5 text-start">
                <h2 className="text-xl md:text-2xl font-bold">
                  {card.role} <span className="text-purple">· {card.company}</span>
                </h2>
                <p className="text-xs uppercase tracking-widest text-white-200 mt-1">
                  {card.period}
                </p>
                <p className="text-white-100 mt-3 font-semibold">{card.summary}</p>
                <ul className="mt-3 flex flex-col gap-1.5">
                  {card.highlights.map((item) => (
                    <li key={item} className="flex gap-2 text-sm text-white-200">
                      <span aria-hidden="true" className="text-purple">▹</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Button>
        ))}
      </div>
    </section>
  );
};

export default Experience;
