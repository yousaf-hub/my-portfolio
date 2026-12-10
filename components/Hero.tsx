import { FaDownload, FaLocationArrow } from "react-icons/fa6";

import { highlights } from "@/data";
import MagicButton from "./MagicButton";
import { Spotlight } from "./ui/Spotlight";
import { TextGenerateEffect } from "./ui/TextGenerateEffect";

const Hero = () => {
  return (
    <div className="pb-20 pt-36">
      {/**
       *  UI: Spotlights
       *  Link: https://ui.aceternity.com/components/spotlight
       */}
      <div>
        <Spotlight
          className="-top-40 -left-10 md:-left-32 md:-top-20 h-screen"
          fill="white"
        />
        <Spotlight
          className="h-[80vh] w-[50vw] top-10 left-full"
          fill="purple"
        />
        <Spotlight className="left-80 top-28 h-[80vh] w-[50vw]" fill="blue" />
      </div>

      {/**
       *  UI: grid
       *  change bg color to bg-black-100 and reduce grid color from
       *  0.2 to 0.03
       */}
      <div
        className="h-screen w-full dark:bg-black-100 bg-white dark:bg-grid-white/[0.03] bg-grid-black-100/[0.2]
       absolute top-0 left-0 flex items-center justify-center"
      >
        {/* Radial gradient for the container to give a faded look */}
        <div
          // chnage the bg to bg-black-100, so it matches the bg color and will blend in
          className="absolute pointer-events-none inset-0 flex items-center justify-center dark:bg-black-100
         bg-white [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]"
        />
      </div>

      <div className="flex justify-center relative my-20 z-10">
        <div className="max-w-[89vw] md:max-w-2xl lg:max-w-[60vw] flex flex-col items-center justify-center">
          <a
            href="#contact"
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-400/30
              bg-emerald-400/10 px-4 py-1.5 text-xs md:text-sm text-emerald-200 hover:bg-emerald-400/20 transition-colors"
          >
            <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 motion-safe:animate-ping" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </span>
            Available now · Open to full-time &amp; contract roles
          </a>

          <p className="uppercase tracking-widest text-xs text-center text-blue-100 max-w-80 md:max-w-xl">
            Frontend Engineer · React · Vue · Next.js · TypeScript
          </p>

          {/**
           *  Link: https://ui.aceternity.com/components/text-generate-effect
           *
           *  change md:text-6xl, add more responsive code
           */}
          <TextGenerateEffect
            words="Building Fast, Scalable Interfaces for Data-Heavy Products"
            className="text-center text-[40px] md:text-5xl lg:text-6xl"
          />

          <p className="text-center md:tracking-wider mb-3 text-sm md:text-lg lg:text-2xl">
            Hi! I&apos;m Yousaf, a Frontend Engineer based in Lahore, Pakistan.
          </p>
          <p className="text-center text-white-200 mb-8 text-sm md:text-base max-w-2xl">
            I build React and Next.js frontends for security, logistics and SaaS
            products: shared component systems, large-dataset tables and live
            maps that stay fast as the product grows.
          </p>

          <ul className="grid grid-cols-3 gap-3 md:gap-4 w-full max-w-2xl">
            {highlights.map((item) => (
              <li
                key={item.label}
                className="rounded-2xl border border-white/[0.1] bg-[#10132E]/70 px-3 py-3 md:py-4 text-center"
              >
                <span className="block text-xl md:text-3xl font-bold text-purple">
                  {item.value}
                </span>
                <span className="block text-[11px] md:text-xs text-white-200 mt-1 leading-snug">
                  {item.label}
                </span>
              </li>
            ))}
          </ul>

          <div className="flex flex-col md:flex-row items-center gap-3 md:gap-5 w-full md:w-auto mt-6 md:mt-0">
            <a href="#projects" className="w-full md:w-auto">
              <MagicButton
                title="See case studies"
                icon={<FaLocationArrow />}
                position="right"
              />
            </a>
            <a
              href="/Yousaf_Iqbal_Frontend_Engineer_CV.pdf"
              download
              className="inline-flex h-12 w-full md:w-60 md:mt-10 items-center justify-center gap-2 rounded-lg
                border border-white/[0.2] text-sm font-medium text-white hover:border-purple hover:text-purple transition-colors"
            >
              <FaDownload aria-hidden="true" />
              Download CV
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
