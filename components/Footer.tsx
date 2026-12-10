import { FaDownload, FaLocationArrow } from "react-icons/fa6";

import { socialMedia } from "@/data";
import MagicButton from "./MagicButton";

const Footer = () => {
  return (
    <footer className="w-full pt-20 pb-10" id="contact">
      {/* background grid */}
      <div className="w-full absolute left-0 -bottom-72 min-h-96">
        <img
          src="/footer-grid.svg"
          alt="grid"
          className="w-full h-full opacity-50 "
        />
      </div>

      <div className="flex flex-col items-center">
        <h1 className="heading lg:max-w-[45vw]">
          Looking for a <span className="text-purple">frontend engineer</span>,
          or need help building your product?
        </h1>
        <p className="text-white-200 md:mt-10 my-5 text-center">
          I&apos;m open to remote full-time and contract roles.
        </p>
        <div className="flex flex-col md:flex-row items-center gap-4 md:gap-6 w-full md:w-auto">
          <a
            href="/Yousaf_Iqbal_Frontend_Engineer_CV.pdf"
            download
            className="w-full md:w-auto"
          >
            <MagicButton
              title="Download CV"
              icon={<FaDownload />}
              position="right"
            />
          </a>
          <a
            href="mailto:yousafiqbal876@gmail.com?subject=Project%20inquiry"
            className="w-full md:w-auto"
          >
            <MagicButton
              title="Start a project"
              icon={<FaLocationArrow />}
              position="right"
            />
          </a>
        </div>
      </div>
      <div className="flex mt-16 md:flex-row flex-col justify-between items-center">
        <p className="md:text-base text-sm md:font-normal font-light">
          Copyright © {new Date().getFullYear()} Yousaf Iqbal
        </p>

        <div className="flex items-center md:gap-3 gap-6">
          {socialMedia.map((info) => (
            <a
              key={info.id}
              href={info.link}
              {...(info.link.startsWith("http") && {
                target: "_blank",
                rel: "noopener noreferrer",
              })}
              aria-label={info.name}
              className="w-10 h-10 cursor-pointer flex justify-center items-center backdrop-filter backdrop-blur-lg saturate-180 bg-opacity-75 bg-black-200 rounded-lg border border-black-300"
            >
              <img src={info.img} alt={info.name} width={20} height={20} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
