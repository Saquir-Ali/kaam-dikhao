import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const Hero11 = ({ name, title, bio }) => {
  const safeName = typeof name === "string" && name.trim() !== "" ? name : "Unknown";
  const safeTitle = typeof title === "string" && title.trim() !== "" ? title : "No Title";
  const safeBio = typeof bio === "string" && bio.trim() !== "" ? bio : "";

  const bootLines = [
    "Initializing neural modules...",
    "Establishing uplink...",
    "Authenticating identity...",
    "Access granted.",
    `>> system.user = "${safeName}"`,
    `>> role: ${safeTitle}`,
  ];

  const [displayedLines, setDisplayedLines] = useState([]);

  useEffect(() => {
    setDisplayedLines([]);
    let index = 0;

    const interval = setInterval(() => {
      if (index < bootLines.length) {
        setDisplayedLines((lines) => [...lines, bootLines[index]]);
        index++;
      } else {
        clearInterval(interval);
      }
    }, 800);

    return () => clearInterval(interval);
  }, [safeName, safeTitle]);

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
              <span className="text-cyan-500">~</span>{" "}
              {typeof line === "string" &&
              typeof safeName === "string" &&
              line.includes(safeName) ? (
                <span className="text-neon-blue font-bold">{line}</span>
              ) : typeof line === "string" &&
                typeof safeTitle === "string" &&
                line.includes(safeTitle) ? (
                <span className="text-neon-pink font-semibold">{line}</span>
              ) : (
                line
              )}
            </div>
          ))}

          {displayedLines.length === bootLines.length && (
            <motion.div
              className="pt-6 space-y-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
            >
              <h1 className="text-3xl md:text-4xl font-extrabold text-neon-blue drop-shadow-lg tracking-wide">
                {safeName}
              </h1>
              <h2 className="text-xl md:text-2xl text-neon-pink font-medium tracking-wide">
                {safeTitle}
              </h2>
              <p className="text-cyan-200 pt-2 italic">"{safeBio}"</p>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero11;
