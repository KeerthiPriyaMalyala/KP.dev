import { useMemo, useState } from "react";
import SplashLoader from "./components/SplashLoader.jsx";
import AnalyticsTracker from "./components/AnalyticsTracker.jsx";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import AboutMe from "./components/AboutMe.jsx";
import Skills from "./components/Skills.jsx";
import Projects from "./components/Projects.jsx";
import Experience from "./components/Experience.jsx";
import Contact from "./components/Contact.jsx";

function AmbientBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden">
      <div className="absolute -left-48 -top-40 h-[32rem] w-[32rem] rounded-full bg-cyan-400/20 blur-[120px]" />
      <div className="absolute -right-40 top-[15%] h-[30rem] w-[30rem] rounded-full bg-violet-600/20 blur-[130px]" />
      <div className="absolute bottom-[8%] left-[28%] h-[24rem] w-[24rem] rounded-full bg-teal-300/10 blur-[110px]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.055)_1px,transparent_1px)] [background-size:28px_28px] opacity-30" />
    </div>
  );
}

export default function App() {
  const [splashDone, setSplashDone] = useState(false);
  const currentYear = useMemo(() => new Date().getFullYear(), []);

  return (
    <>
      {!splashDone && <SplashLoader onDone={() => setSplashDone(true)} />}
      <main className="relative min-h-screen overflow-hidden bg-[#0b0f14] text-slate-100">
        <AmbientBackground />
        <AnalyticsTracker />
        <Navbar />
        <div className="relative z-10">
          <Hero />
          <AboutMe />
          <Skills />
          <Projects />
          <Experience />
          <Contact />
          <footer className="mx-auto max-w-6xl px-6 pb-10 pt-6 text-center text-sm text-slate-500">
            <div className="mb-8 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
            <p>Built with curiosity, fixed with patience, improved with every bug.</p>
            <p className="mt-2">© {currentYear} Keerthi Priya Malyala</p>
          </footer>
        </div>
      </main>
    </>
  );
}