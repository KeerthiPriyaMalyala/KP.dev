import { motion } from "framer-motion";
import profile from "../assets/Profile1.jpeg";

export default function AboutMe() {
  return (
    <motion.section
      id="about"
      initial={{ opacity: 0, y: 35 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}
      className="mx-auto grid max-w-6xl gap-10 px-6 py-24 lg:grid-cols-2 lg:items-center"
    >
      <div className="relative mx-auto aspect-square w-full max-w-sm">
        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-cyan-300/40 via-violet-500/35 to-transparent blur-2xl" />
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-full border border-cyan-300/25 bg-gradient-to-br from-cyan-300/10 to-violet-500/10 shadow-[0_0_70px_rgba(0,245,212,0.18)]">
  <img
    src={profile}
    alt="profile"
    className="h-full w-full object-cover"
  />
</div>n
      </div>
      <div>
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-cyan-200">About</p>
        <h2 className="font-display text-4xl font-semibold text-white md:text-6xl">Curiosity became my starting point.</h2>
        <div className="mt-8 space-y-5 text-lg leading-8 text-slate-300">
          <p>I started with curiosity — and a lot of “let me try this” moments.</p>

            <p>That curiosity grew into building full-stack apps, exploring AI/ML, and understanding how systems come together in real use.</p>

            <p>I enjoy solving problems, but more than that — I enjoy making things simple and usable.</p>

            <p className="text-white">Not perfect. Just improving with every build.</p>
        </div>
      </div>
    </motion.section>
  );
}