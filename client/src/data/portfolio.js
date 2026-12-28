import { VscVscode } from "react-icons/vsc";
import {
  SiApollographql,
  SiC,
  SiCloudinary,
  SiCplusplus,
  SiCss,
  SiExpress,
  SiFastapi,
  SiGit,
  SiGithub,
  SiGraphql,
  SiHtml5,
  SiJavascript,
  SiJsonwebtokens,
  SiMongodb,
  SiMysql,
  SiNodedotjs,
  SiNumpy,
  SiPandas,
  SiPostgresql,
  SiPostman,
  SiPython,
  SiReact,
  SiRender,
  SiTailwindcss,
  SiVercel,
} from "react-icons/si";

export const email = "aadi1990chy@gmail.com";

export const links = {
  github: "https://github.com/aadityach4udhary",
  linkedin: "https://www.linkedin.com/in/aaditya-chaudhary-b42a73322/",
  twitter: "https://x.com/aadityach4udhry",
};

export const navItems = [
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export const experiences = [
  {
    role: "Full Stack Web Developer",
    organization: "Self-Directed",
    period: "Present",
    points: [
      "Built full-stack web applications using React, Node.js, Express.js, MongoDB, and PostgreSQL.",
      "Implemented user authentication, cloud data persistence, and responsive user interfaces.",
      "Practiced core data structures, algorithms, and object-oriented programming in C, C++, Java, and Python.",
    ],
    highlights: ["React", "Node.js", "MongoDB", "PostgreSQL"],
  },
];

export const projects = [
  {
    name: "FocusFlow",
    meta: "Student productivity web app",
    description:
      "A web app for students to organize tasks, track deadlines, and run focused study sessions with user authentication and cloud storage in MongoDB Atlas.",
    technologies: ["React", "JavaScript", "MongoDB Atlas", "Vercel"],
    url: "https://focus-flowm.vercel.app/",
    host: "focus-flowm.vercel.app",
    preview: "/focusflow-preview.png",
    source: "https://github.com/aadityach4udhary/focusflow",
    layout: "wide",
  },
  {
    name: "Projectub",
    meta: "Project management workspace",
    description:
      "A workspace for planning tasks, tracking milestones, and keeping team and academic deliverables in one shared place.",
    technologies: ["React", "HTML / CSS", "Responsive UI", "Vercel"],
    url: "https://projectub.vercel.app/",
    host: "projectub.vercel.app",
    preview: "/projectub-preview.png",
    source: "https://github.com/aadityach4udhary/projectub",
    layout: "split",
  },
];

export const skillGroups = [
  {
    title: "Languages",
    skills: [
      { name: "C", Icon: SiC, color: "#A8B9CC" },
      { name: "C++", Icon: SiCplusplus, color: "#00599C" },
      { name: "Python", Icon: SiPython, color: "#3776AB" },
      { name: "JavaScript", Icon: SiJavascript, color: "#F7DF1E" },
    ],
  },
  {
    title: "Frontend",
    skills: [
      { name: "HTML", Icon: SiHtml5, color: "#E34F26" },
      { name: "CSS", Icon: SiCss, color: "#1572B6" },
      { name: "Tailwind CSS", Icon: SiTailwindcss, color: "#06B6D4" },
      { name: "React", Icon: SiReact, color: "#61DAFB" },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Node.js", Icon: SiNodedotjs, color: "#339933" },
      { name: "Express.js", Icon: SiExpress, color: "#68A063" },
      { name: "JWT", Icon: SiJsonwebtokens, color: "#D63AFF" },
    ],
  },
  {
    title: "APIs",
    skills: [
      { name: "REST", textIcon: "API", color: "#D946EF" },
      { name: "FastAPI", Icon: SiFastapi, color: "#009688" },
      { name: "GraphQL", Icon: SiGraphql, color: "#E10098" },
      { name: "Apollo GraphQL", Icon: SiApollographql, color: "#7E57C2" },
    ],
  },
  {
    title: "Databases",
    skills: [
      { name: "MongoDB", Icon: SiMongodb, color: "#47A248" },
      { name: "MySQL", Icon: SiMysql, color: "#4479A1" },
      { name: "PostgreSQL", Icon: SiPostgresql, color: "#4169E1" },
    ],
  },
  {
    title: "Data science",
    skills: [
      { name: "NumPy", Icon: SiNumpy, color: "#4DABCF" },
      { name: "Pandas", Icon: SiPandas, color: "#8B7CF6" },
    ],
  },
  {
    title: "Tools",
    skills: [
      { name: "Git", Icon: SiGit, color: "#F05032" },
      { name: "GitHub", Icon: SiGithub, color: "#8B949E" },
      { name: "VS Code", Icon: VscVscode, color: "#007ACC" },
      { name: "Vercel", Icon: SiVercel, color: "currentColor" },
      { name: "Render", Icon: SiRender, color: "#46E3B7" },
      { name: "Postman", Icon: SiPostman, color: "#FF6C37" },
      { name: "Cloudinary", Icon: SiCloudinary, color: "#3448C5" },
    ],
  },
];

export const coursework = [
  "Data Structures & Algorithms",
  "Software Engineering",
  "Web Programming",
  "Cybersecurity",
  "System Design",
];

export const pillTagClass =
  "inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-2.5 py-0.5 text-[12.1px] font-medium leading-4 text-body transition-colors duration-200 hover:border-accent/45 hover:bg-surface-hover hover:text-ink";
