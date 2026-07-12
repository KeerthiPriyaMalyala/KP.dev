import { motion } from "framer-motion";
import { BriefcaseBusiness } from "lucide-react";

const EXPERIENCE = [
    {
    role: "Python Tutor - Preply",
    time: "Now",
    body: "From explaining code to writing it — I teach students Python through logic and clarity, while also building real-world applications that connect data, APIs, and clean user interfaces into working systems."
  },
   {
    role: "AI/ML Explorer",
    time: "2026 – Current focus",
    body: "Exploring Machine Learning, Deep Learning, NLP, and LLM-based applications — building small intelligent tools and understanding how models behave in real-world use cases."
  },
   {
    role: "Full Stack Builder",
    time: "2025",
    body: "Built full-stack applications using React, Node.js, Express.js, MongoDB, and Tailwind CSS with focus on clean UI, scalable backend, and real-world functionality."
  },
   {
    role: "Programming Foundations",
    time: "2024",
    body: "Started my coding journey with C, Python, and Java — building core logic, problem-solving skills, and strong programming fundamentals."
  },
];

export default function Experience() {
  return (
    <motion.section
      id="experience"
      initial={{ opacity: 0, y: 35 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}
      className="mx-auto max-w-5xl px-6 py-24"
    >
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-cyan-200">Experience</p>
      <h2 className="mb-12 font-display text-4xl font-semibold text-white md:text-6xl">A timeline of building, learning, and refining.</h2>
      <div className="relative space-y-6 before:absolute before:bottom-0 before:left-6 before:top-0 before:w-px before:bg-gradient-to-b before:from-cyan-300 before:via-violet-400 before:to-transparent md:before:left-1/2">
        {EXPERIENCE.map((item, index) => (
          <motion.div
            key={item.role}
            initial={{ opacity: 0, x: index % 2 === 0 ? -26 : 26 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            className={`relative grid gap-6 md:grid-cols-2 ${index % 2 === 1 ? "md:[&>div]:col-start-2" : ""}`}
          >
            <div className="ml-16 rounded-[1.75rem] border border-white/10 bg-white/[0.055] p-6 backdrop-blur-xl md:ml-0">
              <div className="mb-4 flex items-center gap-3 text-cyan-200">
                <BriefcaseBusiness className="h-5 w-5" />
                <span className="text-sm font-semibold uppercase tracking-[0.2em]">{item.time}</span>
              </div>
              <h3 className="font-display text-2xl font-semibold text-white">{item.role}</h3>
              <p className="mt-3 leading-7 text-slate-400">{item.body}</p>
            </div>
            <span className="absolute left-[1.15rem] top-8 h-4 w-4 rounded-full bg-cyan-300 shadow-[0_0_30px_rgba(0,245,212,0.8)] md:left-1/2 md:-translate-x-1/2" />
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}