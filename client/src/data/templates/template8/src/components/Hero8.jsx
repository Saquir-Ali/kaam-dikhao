import { motion } from "framer-motion";
import { useRef, useEffect } from "react";
import ParticleRing8 from "./ParticleRing8"; // adjust path as needed

const Hero8 = ({ name, title, bio }) => {
  const textRef = useRef(null);

  useEffect(() => {
    const text = textRef.current;
    if (!text) return;

    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      const { left, top, width, height } = text.getBoundingClientRect();
      const x = (clientX - left) / width - 0.5;
      const y = (clientY - top) / height - 0.5;
      text.style.setProperty("--x", `${x * 20}px`);
      text.style.setProperty("--y", `${y * 20}px`);
    };

    text.addEventListener("mousemove", handleMouseMove);
    return () => text.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section
      id="home"
      className="min-h-screen pt-20 flex items-center justify-center px-6 relative overflow-hidden"
    >
      {/* Background Particle Ring - Positioned behind content */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <ParticleRing8 />
      </div>

      {/* Foreground Content */}
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.div
          ref={textRef}
          className="hero-text"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          style={{
            "--x": "0px",
            "--y": "0px",
          }}
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-violet-600">
            {name}
          </h1>
          <h2 className="text-2xl md:text-3xl font-medium mb-8 text-gray-300">
            {title}
          </h2>
          <p className="text-lg md:text-xl max-w-2xl mx-auto text-gray-400 mb-12">
            {bio}
          </p>
        </motion.div>

        <motion.a
          href="#projects"
          className="inline-block px-8 py-3 bg-black border-2 border-rose-400 text-rose-400 rounded-lg font-mono hover:bg-rose-400/10 transition-all relative overflow-hidden group"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <span className="relative z-10">VIEW PROJECTS</span>
          <span className="absolute inset-0 bg-cyan-400/10 opacity-0 group-hover:opacity-100 transition-opacity"></span>
        </motion.a>
      </div>
    </section>
  );
};

export default Hero8;
