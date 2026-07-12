import { motion } from "framer-motion";
import ThreeDCard from "./ui/3d-card.jsx";

export default function ProjectCard({ project, index }) {
  return (
    <ThreeDCard>
      <motion.article
        initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.06 }}
        className="group flex min-h-[20rem] flex-col rounded-[2rem] border border-white/10 bg-white/[0.055] p-6 backdrop-blur-xl transition hover:border-violet-300/45 hover:shadow-[0_0_55px_rgba(124,58,237,0.18)]"
      >
        <div className="mb-8 h-28 rounded-3xl border border-white/10 bg-[radial-gradient(circle_at_25%_20%,rgba(0,245,212,0.28),transparent_30%),radial-gradient(circle_at_75%_60%,rgba(124,58,237,0.3),transparent_35%)]" />
        <h3 className="font-display text-2xl font-semibold text-white">{project.title}</h3>
        <p className="mt-3 flex-1 leading-7 text-slate-400">{project.description}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <span key={tech} className="rounded-full bg-cyan-300/10 px-3 py-1 text-xs font-medium text-cyan-100 ring-1 ring-cyan-300/15">{tech}</span>
          ))}
        </div>
        <div className="mt-6 flex gap-3">
         <a
  href={project.live}
  target="_blank"
  rel="noopener noreferrer"
  className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-950 transition hover:scale-105"
>
  Live
</a> 
<a
  href={project.github}
  target="_blank"
  rel="noopener noreferrer"
  className="rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-white transition hover:scale-105"
>
  GitHub
</a>
        </div>
      </motion.article>
    </ThreeDCard>
  );
}