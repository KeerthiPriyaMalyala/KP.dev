import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center px-6 py-28">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-2">
        <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/5 px-4 py-2 text-sm text-cyan-200">
            <Sparkles className="h-4 w-4" />
             Full Stack Developer • Exploring AI/ML
          </div>
          <h1 className="font-display text-6xl font-semibold leading-tight text-white md:text-8xl">
            Hi, I'm <span className="text-gradient">Keerthi Malyala</span>
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.22, duration: 0.8 }}
            className="mt-6 font-display text-3xl font-medium text-slate-100 md:text-5xl"
          >
            Everything begins as just an idea in my mind…

          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.36, duration: 0.8 }}
            className="mt-6 max-w-2xl text-lg leading-8 text-slate-400"
          >
            Until I turn it into something real, usable, and clean.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.8 }}
            className="mt-10 flex flex-col gap-4 sm:flex-row"
          >
          
            <a
            href="https://drive.google.com/file/d/1TK6E96RwZsqr0anR5TLorUTJ0lyyQsPo/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-cyan-300 to-violet-500 px-7 py-4 font-semibold text-slate-950 transition hover:scale-105"
          >
            View Resume
            <ArrowRight className="h-5 w-5 transition group-hover:translate-x-1" />
          </a>
            <a href="#contact" className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-7 py-4 font-semibold text-white transition hover:scale-105 hover:border-cyan-300/60">
              Contact Me
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, delay: 0.2 }}
          className="relative mx-auto w-full max-w-md"
        >
          <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-br from-cyan-300/35 via-violet-500/30 to-transparent blur-2xl" />
          <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-white/[0.055] p-6 backdrop-blur-xl">
            <div className="mb-8 flex gap-2">
              <span className="h-3 w-3 rounded-full bg-cyan-300" />
              <span className="h-3 w-3 rounded-full bg-violet-400" />
              <span className="h-3 w-3 rounded-full bg-teal-200" />
            </div>
            <div className="space-y-5 font-mono text-sm text-slate-300">
                <p><span className="text-cyan-300">const</span> mindset = "build → break → improve";</p>
                <p><span className="text-violet-300">code</span>(withPurpose);</p>
                <p><span className="text-teal-200">debug</span>(untilItMakesSense);</p>
                <p><span className="text-pink-300">ship</span>(ideasThatWork);</p>
                <p className="text-slate-500">return betterEveryDay;</p>
            </div>
            <div className="mt-10 grid grid-cols-2 gap-3">
              {["Clean UI", "Reliable APIs", "AI Experiments", "Fast Iteration"].map((item) => (
                <div key={item} className="rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-slate-300">{item}</div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}