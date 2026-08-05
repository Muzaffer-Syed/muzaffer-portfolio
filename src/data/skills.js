import { Code2, Server, Database, Terminal, Cpu, FileCode, FileCode2 } from "lucide-react";
import {
  SiReact,
  SiVite,
  SiJavascript,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiFirebase,
  SiPython,
  SiGit,
  SiGithub,
  SiPostman,
  SiVercel,
} from "react-icons/si";

import {
  MessageSquareText,
  Coffee,
  Binary,
  Sparkles,
  Brain,
  Bot,
  MousePointer2,
  Rocket,
  Cloud,
} from "lucide-react";

export const SKILL_GROUPS = [
  {
    title: "Frontend",
    Icon: Code2,
    skills: [
      { name: "React.js", level: 92, Icon: SiReact, color: "#38BDF8" },
      { name: "Tailwind CSS", level: 90, Icon: SiTailwindcss, color: "#22D3EE" },
      { name: "JavaScript (ES6+)", level: 88, Icon: SiJavascript, color: "#F7DF1E" },
      { name: "HTML5", level: 90, Icon: FileCode2, color: "#F97316" },
      { name: "CSS3", level: 88, Icon: FileCode, color: "#60A5FA" },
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
    ],
  },
  {
    title: "Database",
    Icon: Database,
    skills: [
      { name: "MongoDB", level: 85, Icon: SiMongodb, color: "#4ADE80" },
      { name: "Firebase (Basics)", level: 72, Icon: SiFirebase, color: "#F97316" },
    ],
  },
  {
    title: "Programming Languages",
    Icon: Terminal,
    skills: [
      { name: "JavaScript", level: 88, Icon: SiJavascript, color: "#F7DF1E" },
      { name: "Python", level: 80, Icon: SiPython, color: "#60A5FA" },
      { name: "Java", level: 70, Icon: Coffee, color: "#F97316" },
      { name: "C", level: 68, Icon: Binary, color: "#94A3B8" },
    ],
  },
  {
    title: "AI & Machine Learning",
    Icon: Cpu,
    skills: [
      { name: "OpenAI APIs", level: 85, Icon: Sparkles, color: "#38BDF8" },
      { name: "Prompt Engineering", level: 85, Icon: MessageSquareText, color: "#22D3EE" },
      { name: "Machine Learning Fundamentals", level: 76, Icon: Brain, color: "#4ADE80" },
      { name: "AI Chatbot Development", level: 80, Icon: Bot, color: "#60A5FA" },
    ],
  },
];

export const TOOLS_PLATFORMS = [
  { name: "Git", Icon: SiGit, color: "#F97316" },
  { name: "GitHub", Icon: SiGithub, color: "#E2E8F0" },
  { name: "VS Code", Icon: Terminal, color: "#38BDF8" },
  { name: "Cursor AI", Icon: MousePointer2, color: "#22D3EE" },
  { name: "Postman", Icon: SiPostman, color: "#F97316" },
  { name: "Vercel", Icon: SiVercel, color: "#E2E8F0" },
  { name: "Railway", Icon: Rocket, color: "#A78BFA" },
  { name: "Render", Icon: Cloud, color: "#60A5FA" },
];