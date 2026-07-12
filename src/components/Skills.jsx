import { motion } from "framer-motion";
import { Brain, Code2, Terminal, Wrench } from "lucide-react";
import ThreeDCard from "./ui/3d-card.jsx";

const SKILLS = [
  { title: "Frontend", icon: Code2, items: ["React","JavaScript", "HTML","CSS",  "Tailwind CSS", "Responsive UI"] },
  { title: "Backend", icon: Terminal, items: ["Node.js", "Express.js", "Server-side Logic", "REST APIs", "Authentication"] },
  { title: "Programming & Databases", icon: Wrench, items: ["Java","Python","C","SQL","MySQL","MongoDB"] },
  { title: "AI/ML", icon: Brain, items: ["Supervised & Unsupervised Learning",
      "ANN, CNN, RNN",
      "NLP (TF-IDF, Bag of Words)",
      "Transformers & Attention",
      "Data Preprocessing",
      "Model Evaluation & Tuning",
      "Scikit-learn",
      "NumPy, Pandas, Matplotlib, Seaborn"] },
];

export default function Skills() {
  return (
    <motion.section
      id="skills"
      initial={{ opacity: 0, y: 35 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}
      className="mx-auto max-w-6xl px-6 py-24"
    >
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-cyan-200">What I work with</p>
      <h2 className="mb-12 font-display text-4xl font-semibold text-white md:text-6xl">The stack changes. The intent stays clear.</h2>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {SKILLS.map((group, index) => {
          const Icon = group.icon;
          return (
            <ThreeDCard key={group.title}>
              <motion.div
                initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }}
                className="group h-full rounded-[2rem] border border-white/10 bg-white/[0.055] p-6 backdrop-blur-xl transition hover:border-cyan-300/40 hover:shadow-[0_0_45px_rgba(0,245,212,0.16)]"
              >
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-300/10 text-cyan-200 ring-1 ring-cyan-300/20 transition group-hover:bg-cyan-300 group-hover:text-slate-950">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="font-display text-2xl font-semibold text-white">{group.title}</h3>
                <div className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span key={item} className="rounded-full border border-white/10 bg-black/20 px-3 py-1.5 text-sm text-slate-300">{item}</span>
                  ))}
                </div>
              </motion.div>
            </ThreeDCard>
          );
        })}
      </div>
    </motion.section>
  );
}