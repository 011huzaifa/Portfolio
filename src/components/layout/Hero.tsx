import Button from "../ui/Button";
import {
  FaCss,
  FaGithub,
  FaHtml5,
  FaReact,
  FaShopify,
  FaSquareJs,
  FaWordpress,
} from "react-icons/fa6";
import { RiTailwindCssFill } from "react-icons/ri";
import { SiNextdotjs } from "react-icons/si";

const Hero = () => {
  return (
    <section className="container-wide h-screen bg-transparent">
      <div className="h-full flex items-center justify-center flex-col text-center gap-1 pt-28  ">
        {/* <span className="tracking-wider border border-primary/60 py-[3px] px-1 text-[11.5px] text-text/85 text-center">
          {">"} Skills
        </span> */}
        <div className="flex items-center gap-2 border border-primary/50 py-1 px-2 text-xs rounded-md bg-primary/5">
          <span className="h-2 w-2 rounded-full bg-primary animate-pulse inline-block"></span>
          Open to Work
        </div>
        <h1 className="text-center capitalize text-shadow-2xl text-shadow-accent-bg">
          I Build Fast, Scalable Web
          <br /> Apps That Actually Convert
        </h1>
        <p className="md:w-200 tracking-wide leading-5.5 pb-5.5 pt-3 text-text/85 hero-desc">
          Creative Frontend Developer with 2+ years of experience in building
          high-performance, scalable, and responsive web solutions.
        </p>
        <Button>View Projects</Button>
        <div className="skills-logos mt-11">
          <div className="flex items-center justify-center gap-5 px-3 py-1">
            <FaSquareJs className="text-5xl text-yellow-400 hover:scale-110 transition " />
            <FaReact className="text-5xl text-cyan-400 hover:scale-110 transition" />
            <SiNextdotjs className="text-5xl text-sky-100 hover:scale-110 transition" />
            <FaHtml5 className="text-5xl text-orange-500 hover:scale-110 transition" />
            <FaCss className="text-5xl text-blue-500 hover:scale-110 transition" />
            <RiTailwindCssFill className="text-5xl text-sky-400 hover:scale-110 transition" />
            <FaWordpress className="text-5xl text-blue-600 hover:scale-110 transition" />
            <FaShopify className="text-5xl text-green-500 hover:scale-110 transition" />
            <FaGithub className="text-5xl text-white hover:scale-110 transition" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
