import { useState } from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Send } from "lucide-react";
import PlaceholdersVanishInput from "./ui/placeholders-and-vanish-input.jsx";
import emailjs from "@emailjs/browser";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_1j10har",
        "template_bksq5c9",
        e.target,
        "7QEFWy63kWLTiCRKD"
      )
      .then(() => {
        setSubmitted(true);
        e.target.reset();
      })
      .catch((error) => {
        console.log("FAILED...", error);
      });
  };

  return (
    <motion.section
      id="contact"
      initial={{ opacity: 0, y: 35 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}
      className="mx-auto max-w-6xl px-6 py-24"
    >
      <div className="grid gap-10 rounded-[2.5rem] border border-white/10 bg-white/[0.055] p-6 backdrop-blur-xl md:p-10 lg:grid-cols-2">
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-cyan-200">Let's talk</p>
          <h2 className="font-display text-4xl font-semibold text-white md:text-6xl">Let's build something interesting.</h2>
          <p className="mt-6 text-lg text-slate-400">If you have an idea, a project, or just want to talk — I'm in.</p>
          <div className="mt-8 flex gap-3">
            <a href="mailto:keerthipriyamalyalas@gmail.com" className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition hover:scale-110 hover:text-cyan-200"><Mail className="h-5 w-5" /></a>
            <a href="https://github.com/KeerthiPriyaMalyala" className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition hover:scale-110 hover:text-cyan-200"><Github className="h-5 w-5" /></a>
            <a href="https://www.linkedin.com/in/keerthipriyamalyala/" className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition hover:scale-110 hover:text-cyan-200"><Linkedin className="h-5 w-5" /></a>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <PlaceholdersVanishInput name="name" required />
          
          <input name="email" required type="email" placeholder="Email" className="w-full rounded-2xl border border-white/10 bg-black/25 px-5 py-4 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300/60" />
          
          <textarea name="message" required placeholder="Message" rows={6} className="w-full resize-none rounded-2xl border border-white/10 bg-black/25 px-5 py-4 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300/60" />
          
          <button type="submit" className="group inline-flex w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-cyan-300 to-violet-500 px-6 py-4 font-semibold text-slate-950 transition hover:scale-[1.02]">
            Send Message <Send className="h-5 w-5 transition group-hover:translate-x-1" />
          </button>

          {submitted && (
            <p className="rounded-2xl border border-cyan-300/20 bg-cyan-300/10 px-5 py-4 text-sm text-cyan-100">
              Message submitted.
            </p>
          )}
        </form>
      </div>
    </motion.section>
  );
}