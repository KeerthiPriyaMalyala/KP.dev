import { motion } from "framer-motion";
import ProjectCard from "./ProjectCard.jsx";

const PROJECTS = [
  {
    title: "Finora",
    description: "A full-stack AI-powered financial analytics platform that automatically categorizes expenses using machine learning, delivers real-time budgeting and spending insights, and provides secure financial management with JWT authentication.",
    tech: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Python",
      "Flask",
      "Scikit-Learn",
      "JWT"
    ],
    live: "https://finora-lovat-omega.vercel.app/login",
    github: "https://github.com/KeerthiPriyaMalyala/finora"
  },
  {
    title: "BloopTalk",
    description: "An interactive Text-to-Speech web application that transforms text into natural-sounding speech using the Web Speech API, featuring multiple voice options, adjustable pitch and speech rate, responsive design, and an engaging animated user interface.",
    tech: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Web Speech API"
    ],
    live: "https://blooptalk.netlify.app/",
    github: "https://github.com/KeerthiPriyaMalyala/blooptalk"
  },
  {
   title: "AstraOS",

description: "An AI-powered civic governance platform for intelligent complaint analysis, resolution tracking, and citizen engagement.",

tech: [

"React",

"Node.js",

"Express.js",

"MongoDB",

"Python",

"NLP",

"ML",

"YOLO",

"Groq",

"JWT"

],

    live: "https://astraoss.vercel.app/",
    github: "https://github.com/KeerthiPriyaMalyala/astraos"
  }
];
export default function Projects() {
  return (
    <motion.section
      id="projects"
      initial={{ opacity: 0, y: 35 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}
      className="mx-auto max-w-6xl px-6 py-24"
    >
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-cyan-200">Things I've built</p>
      <h2 className="mb-12 font-display text-4xl font-semibold text-white md:text-6xl">A few things I've built — some out of curiosity, some out of necessity.</h2>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {PROJECTS.map((project, index) => (
          <ProjectCard key={project.title} project={project} index={index} />
        ))}
      </div>
    </motion.section>
  );
}