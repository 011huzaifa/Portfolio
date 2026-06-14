import { MdCastForEducation } from "react-icons/md";
import AboutImage from "../../assets/images/about.png";
import "./about.css";
import { GiBookshelf } from "react-icons/gi";
import { PiBooks } from "react-icons/pi";

export default function About() {
  return (
    <section className="container-wide py-18">
      <div className="w-full flex md:flex-row flex-col items-center justify-between mt-15 gap-10">
        <div className="about-img-wrapper w-full">
          <img
            src={AboutImage}
            alt="web developer"
            className="about-img object-cover h-full w-full border-b-2 border-r-2 rounded-xl shadow-2xs border-primary/50"
          />
        </div>
        <div className="about-content w-full">
        <span className="tracking-wider text-sm text-primary/95 text-center uppercase">
          02. Who I am
        </span>
          <h2 className="capitalize text-shadow-2xl text-shadow-accent-bg">
            About <span className="text-primary">Me</span>
          </h2>
          <p className="tracking-wide leading-5.5 pb-3 text-text/85 text-justify">
            I’m Muhammad Huzaifa, a frontend web developer focused on turning
            ideas into clean and usable interfaces. <br /> <br /> I mainly work
            on building fast, responsive, and easy-to-use websites that feel
            smooth for users. My goal is to create solutions that work well for
            both users and business needs. I keep things simple, focusing on
            performance, responsiveness, and making sure everything works
            properly across devices.
          </p>
          <div className="flex items-center justify-center gap-4">
        <div className="bg-[#111] w-full p-5 rounded-md shadow-2xl shadow-primary/5">
          <h4 className="w-full py-0.5 text-primary">Education</h4>
          <p className="text-text/75">(HDSE) Higher Diploma in Software Engeering</p>
        </div>
        <div className="bg-[#111] w-full p-5 rounded-md shadow-2xl shadow-primary/5">
          <h4 className="w-full py-0.5 text-primary">Experience</h4>
          <p className="text-text/75">1.5+ years of experience in web development.</p>
        </div>
          </div>
        </div>
      </div>
    </section>
  );
}
