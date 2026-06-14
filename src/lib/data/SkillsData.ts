import { BiLogoShopify, BiLogoVisualStudio } from "react-icons/bi";
import { BsTypescript } from "react-icons/bs";
import { FaBootstrap, FaCss, FaGitAlt, FaGithub, FaHtml5, FaReact, FaShopify, FaSquareJs, FaWordpress } from "react-icons/fa6";
import { RiTailwindCssFill } from "react-icons/ri";
import { SiNextdotjs, SiPhp } from "react-icons/si";

 export const languageAndTools = [
    {skill: 'JavaScript', icon: FaSquareJs, color: 'text-yellow-400'},
    {skill: 'TypeScript', icon: BsTypescript  , color: 'text-[#377CC8]'},
    {skill: 'PHP', icon: SiPhp , color: 'text-[#377CC8]'},
    {skill: 'Liquid', icon: BiLogoShopify , color: 'text-[#98C054]'},
    {skill: 'HTML', icon: FaHtml5 , color: 'text-orange-500'},
    {skill: 'CSS', icon: FaCss , color: 'text-blue-500'},
    {skill: 'VS Code', icon: BiLogoVisualStudio , color: 'text-blue-500'},
    {skill: 'Github', icon: FaGithub , color: 'text-white'},
    {skill: 'Git', icon: FaGitAlt , color: 'text-orange-600'},
  ]
 export const frameworkAndCMS = [
    {skill: 'React', icon: FaReact , color: 'text-cyan-400'},
    {skill: 'Next.js', icon: SiNextdotjs  , color: 'text-sky-100'},
    {skill: 'Tailwind CSS', icon: RiTailwindCssFill , color: 'text-sky-400'},
    {skill: 'Bootstrap', icon: FaBootstrap , color: 'text-purple-400'},
    {skill: 'Wordpress', icon: FaWordpress , color: 'text-blue-600'},
    {skill: 'Shopify', icon: FaShopify , color: 'text-green-500'}
  ]