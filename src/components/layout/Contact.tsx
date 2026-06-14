import { FaGithub } from "react-icons/fa6";
import { MdOutlineMail } from "react-icons/md";
import './contact.css'
import Button from "../ui/Button";

export default function Contact() {
  return (
    <section className="container-wide py-18">
      <div className="flex items-start justify-center mb-3 gap-10">
        <div className="contact-left contact-content w-[55%]">
          <span className="tracking-wider text-sm text-primary/95 text-center uppercase">
            05. Get in touch
          </span>
          <h1 className="capitalize text-shadow-2xl text-shadow-accent-bg tracking-wider">
            Let's work
            <span className="text-primary"> together.</span>
          </h1>
          {/* Contact Details eg, github, email etc */}
          <div className="flex gap-3.5">

          <div className="h-full w-full py-2.5 px-3.5 transition-all duration-1000 bg-[#111] border border-primary/10 shadow-lg rounded-md mt-4 flex items-center gap-2.5">
            <span className="text-primary text-xl"> <MdOutlineMail /> </span>
            <div>
                <span className="text-sm text-text/50">Email</span> <br />
                <a href="#">huzaifa.dev@gmail.com</a>
            </div>
          </div>
          <div className="h-full w-full py-2.5 px-3.5 transition-all duration-1000 bg-[#111] border border-primary/10 shadow-lg rounded-md mt-4 flex items-center gap-2.5">
            <span className="text-primary text-xl"> <FaGithub /> </span>
            <div>
                <span className="text-sm text-text/50">Github</span> <br />
                <a href="#">https://github.com/011huzaifa</a>
            </div>
          </div>
          </div>
          <div className="flex items-center gap-3 w-full bg-[#111] py-2.5 px-3 border border-primary/10 shadow-lg rounded-md mt-3">
          <span className="h-2 w-2 rounded-full bg-primary animate-pulse inline-block"></span>
          <p>Currently open to freelance projects, full-time remote roles, and collaborations.</p>
          </div>
        </div>
        <div className="contact-right contact-form w-[45%] border border-primary/20 p-8 rounded-md bg-[#111]">
          <form action="">
            <label htmlFor="">Name</label>
            <input type="text" placeholder="John Doe" />
            <label htmlFor="">Email</label>
            <input type="email" placeholder="john.doe@gmail.com" />
            <label htmlFor="">Subject</label>
            <input type="email" placeholder="Freelance Work..." />
            <label htmlFor="">Message</label>
            <textarea name="" id="" placeholder="I want to build..." />
            <Button>Send Message</Button>
          </form>
        </div>
      </div>
    </section>
  );
}
