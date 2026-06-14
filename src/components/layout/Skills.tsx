import "./skills.css";
import { BiCodeAlt } from "react-icons/bi";
import { GiNotebook } from "react-icons/gi";
import { frameworkAndCMS, languageAndTools } from "../../lib/data/SkillsData";

export default function () {
  return (
    <section className="container-wide py-18">
      <div className="flex items-start justify-start mb-3">
        <span className="tracking-wider text-sm text-primary/95 uppercase">
          02. Skills
        </span>
      </div>
      <h1 className="pb-9 capitalize text-shadow-2xl text-shadow-accent-bg text-left">
        My Tech <span className="text-primary"> Stack</span>
      </h1>
      <div className="w-full grid grid-cols-2 gap-10">
        {/* Skills Boxes */}

         {/* Redndering skills and its icon (language and tools) */}
        <div className="h-full w-full py-8 px-5 transition-all duration-1000 bg-[#111] border border-primary/10 shadow-lg rounded-2xl">
          <h3 className="text-2xl font-medium flex items-center gap-2.5 text-shadow-2xs text-primary">
            <span className="text-primary">
              <BiCodeAlt />
            </span>
            Languages & Tools
          </h3>
         
          <div className="flex items-center gap-5 w-fit flex-wrap mt-8 px-8 skills">
            {languageAndTools.map((skill) => {
              let Icon = skill.icon;
              return (
                <div className="inline-flex items-end gap-1.5 border-text/10 ">
                  <span
                    className={`${skill.color} text-2xl hover:scale-110 transition`}
                  >
                    <Icon />
                  </span>
                  <span className="text-md">{skill.skill}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Redndering skills and its icon (Framework and CMS) */}
        <div className="h-full w-full py-8 px-5 transition-all duration-1000 bg-[#111] border border-primary/10 shadow-lg rounded-2xl">
          <h3 className="text-2xl font-medium flex items-center gap-2.5 text-shadow-2xs text-primary">
            <span className="text-primary">
              <GiNotebook />
            </span>
            Frameworks & CMS
          </h3>
          <div className="flex items-center gap-5 w-fit flex-wrap mt-8 px-8 skills">
            {frameworkAndCMS.map((skill) => {
              let Icon = skill.icon;
              return (
                <div className="inline-flex items-end gap-1.5 border-text/10 ">
                  <span
                    className={`${skill.color} text-2xl hover:scale-110 transition`}
                  >
                   <Icon /> 
                  </span>
                  <span className="text-md">{skill.skill}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
