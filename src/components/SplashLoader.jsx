import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function SplashLoader({ onDone }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      setTimeout(onDone, 600);
    }, 1800);
    return () => clearTimeout(timer);
  }, [onDone]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="splash"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#0b0f14]"
        >
          <motion.div
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.55 }}
            className="flex flex-col items-center gap-6"
          >
            <div className="relative flex h-20 w-20 items-center justify-center rounded-full border border-cyan-300/30 bg-cyan-300/10 shadow-[0_0_60px_rgba(0,245,212,0.35)]">
              <div className="h-10 w-10 rounded-full border-2 border-t-cyan-300 border-r-violet-400 border-b-transparent border-l-transparent animate-spin" />
            </div>
            <p className="font-display text-sm font-semibold uppercase tracking-[0.4em] text-slate-400">
              Preparing your view...
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}