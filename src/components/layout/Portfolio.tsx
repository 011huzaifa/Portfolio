import { FaGithub, FaLink, FaLinkSlash } from "react-icons/fa6";
import Button from "../ui/Button";
import { BiArrowToTop, BiLinkExternal } from "react-icons/bi";
import { BsArrow90DegUp } from "react-icons/bs";

export default function Portfolio() {
  return (
    <section className="container-wide py-18">
      <div className="">
        <span className="tracking-wider text-sm text-primary/95 text-center uppercase">
          04. Case Studies
        </span>
        <h1 className="tracking-wider">
          Selected <span className="text-primary">Work</span>
        </h1>
        <div className="relative">
                 {/* Project Cards Grid */}
          <div className="grid md:grid-cols-3 grid-cols-2 gap-5 justify-center items-center mt-10">
            <div className="bg-[#111] px-4 py-6 shadow-2xs shadow-primary/10 border border-primary/20 rounded-md h-full w-full">
              <img
                className="rounded"
                src="https://sayedanowar.netlify.app/assets/CloudShift-BxHK32zl.webp"
                alt=""
              />
              <span className="bg-primary text-bg font-medium px-2.5 py-1 text-xs rounded-md absolute left-71 top-47">
                Web App
              </span>
              <h3 className="py-4">CloudShift</h3>
              <p className="text-text/80 text-justify">
                CloudShift is a modern cloud storage solution built with React,
                Vite, and Shadcn UI, Appwrite for backend authentication and
                ImageKit for optimized media storage and delivery.
              </p>
              <div className="flex items-center justify-between mt-8">
                <Button className="flex items-center gap-1.5">
                  <span>
                    <FaGithub />
                  </span>{" "}
                  Github
                </Button>
                <button className="flex items-center gap-1.5 outlined-button">
                  <span>
                    <BiLinkExternal />
                  </span>{" "}
                  Website
                </button>
              </div>
            </div>
            <div className="bg-[#111] px-4 py-6 shadow-2xs shadow-primary/10 border border-primary/20 rounded-md h-full w-full">
              <img
                className="rounded"
                src="https://sayedanowar.netlify.app/assets/CloudShift-BxHK32zl.webp"
                alt=""
              />
              <span className="bg-primary text-bg font-medium px-2.5 py-1 text-xs rounded-md absolute left-71 top-47">
                Web App
              </span>
              <h3 className="py-4">CloudShift</h3>
              <p className="text-text/80 text-justify">
                CloudShift is a modern cloud storage solution built with React,
                Vite, and Shadcn UI, Appwrite for backend authentication and
                ImageKit for optimized media storage and delivery.
              </p>
              <div className="flex items-center justify-between mt-8">
                <Button className="flex items-center gap-1.5">
                  <span>
                    <FaGithub />
                  </span>{" "}
                  Github
                </Button>
                <button className="flex items-center gap-1.5 outlined-button">
                  <span>
                    <BiLinkExternal />
                  </span>{" "}
                  Website
                </button>
              </div>
            </div>
            <div className="bg-[#111] px-4 py-6 shadow-2xs shadow-primary/10 border border-primary/20 rounded-md h-full w-full">
              <img
                className="rounded"
                src="https://sayedanowar.netlify.app/assets/CloudShift-BxHK32zl.webp"
                alt=""
              />
              <span className="bg-primary text-bg font-medium px-2.5 py-1 text-xs rounded-md absolute left-71 top-47">
                Web App
              </span>
              <h3 className="py-4">CloudShift</h3>
              <p className="text-text/80 text-justify">
                CloudShift is a modern cloud storage solution built with React,
                Vite, and Shadcn UI, Appwrite for backend authentication and
                ImageKit for optimized media storage and delivery.
              </p>
              <div className="flex items-center justify-between mt-8">
                <Button className="flex items-center gap-1.5">
                  <span>
                    <FaGithub />
                  </span>{" "}
                  Github
                </Button>
                <button className="flex items-center gap-1.5 outlined-button">
                  <span>
                    <BiLinkExternal />
                  </span>{" "}
                  Website
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
