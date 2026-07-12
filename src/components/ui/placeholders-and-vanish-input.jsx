import { useState, useEffect, useRef } from "react";

const PLACEHOLDERS = [
  "Your name...",
  "What's this about?",
  "Got an idea?",
  "Let's collaborate...",
  "Say hello...",
];

export default function PlaceholdersVanishInput({ name, type = "text", required, className = "" }) {
  const [index, setIndex] = useState(0);
  const [value, setValue] = useState("");
  const [vanish, setVanish] = useState(false);
  const interval = useRef(null);

  useEffect(() => {
    interval.current = setInterval(() => {
      if (!value) {
        setVanish(true);
        setTimeout(() => {
          setIndex((prev) => (prev + 1) % PLACEHOLDERS.length);
          setVanish(false);
        }, 300);
      }
    }, 2800);
    return () => clearInterval(interval.current);
  }, [value]);

  return (
    <div className="relative">
      <input
        name={name}
        type={type}
        required={required}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className={`w-full rounded-2xl border border-white/10 bg-black/25 px-5 py-4 text-white outline-none transition focus:border-cyan-300/60 focus:shadow-[0_0_30px_rgba(0,245,212,0.12)] ${className}`}
      />
      {!value && (
        <span
          className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-slate-500 transition-opacity duration-300"
          style={{ opacity: vanish ? 0 : 1 }}
        >
          {PLACEHOLDERS[index]}
        </span>
      )}
    </div>
  );
}