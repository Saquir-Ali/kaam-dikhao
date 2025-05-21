import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const bootLines = [
  "Initializing neural modules...",
  "Establishing uplink...",
  "Authenticating identity...",
  "Access granted.",
  '>> system.user = "Neo Syntax"',
  ">> role: Neural Web Architect",
];

const Hero11 = ({ name, title, bio }) => {
  const [displayedLines, setDisplayedLines] = useState([]);

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setDisplayedLines((lines) => [...lines, bootLines[index]]);
      index++;
      if (index === bootLines.length) clearInterval(interval);
    }, 800);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="min-h-[50vh] pt-10">
      <div className="bg-black/30 border border-cyan-800/30 rounded-xl p-6 md:p-10 shadow-lg shadow-cyan-500/10">
        <motion.div
          className="text-sm md:text-base font-mono text-cyan-300 leading-relaxed space-y-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          {displayedLines.map((line, idx) => (
            <div key={idx} className="whitespace-pre">
              <span className="text-cyan-500">~</span> {line}
            </div>
          ))}

          {displayedLines.length === bootLines.length && (
            <motion.div
              className="pt-4 text-magenta-400"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
            >
              "{bio}"
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero11;
