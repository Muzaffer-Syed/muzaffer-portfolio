import { Code2, Server, Cpu, Database } from "lucide-react";
import {
  SiReact,
  SiTailwindcss,
  SiJavascript,
  SiVite,
  SiNodedotjs,
  SiExpress,
  SiPython,
  SiMongodb,
  SiGit,
  SiDocker,
  SiPostman,
} from "react-icons/si";
import { Brain, ShieldCheck, MessageSquareText, Languages } from "lucide-react";

export const SKILL_GROUPS = [
  {
    title: "Frontend",
    Icon: Code2,
    skills: [
      { name: "React.js", level: 92, Icon: SiReact, color: "#38BDF8" },
      { name: "Tailwind CSS", level: 90, Icon: SiTailwindcss, color: "#22D3EE" },
      { name: "JavaScript (ES6+)", level: 88, Icon: SiJavascript, color: "#F7DF1E" },
      { name: "Vite", level: 85, Icon: SiVite, color: "#A78BFA" },
    ],
  },
  {
    title: "Backend",
    Icon: Server,
    skills: [
      { name: "Node.js", level: 85, Icon: SiNodedotjs, color: "#4ADE80" },
      { name: "Express.js", level: 85, Icon: SiExpress, color: "#E2E8F0" },
      { name: "REST APIs", level: 88, Icon: MessageSquareText, color: "#60A5FA" },
      { name: "Python", level: 80, Icon: SiPython, color: "#60A5FA" },
    ],
  },
  {
    title: "AI & Data",
    Icon: Cpu,
    skills: [
      { name: "AI-Powered Systems", level: 82, Icon: Brain, color: "#38BDF8" },
      { name: "Scam / Risk Analysis Models", level: 78, Icon: ShieldCheck, color: "#22D3EE" },
      { name: "Prompt Engineering", level: 85, Icon: MessageSquareText, color: "#60A5FA" },
      { name: "Multilingual NLP", level: 75, Icon: Languages, color: "#4ADE80" },
    ],
  },
  {
    title: "Database & Tools",
    Icon: Database,
    skills: [
      { name: "MongoDB", level: 85, Icon: SiMongodb, color: "#4ADE80" },
      { name: "Git & GitHub", level: 90, Icon: SiGit, color: "#F97316" },
      { name: "Docker", level: 78, Icon: SiDocker, color: "#38BDF8" },
      { name: "Postman", level: 85, Icon: SiPostman, color: "#F97316" },
    ],
  },
];
