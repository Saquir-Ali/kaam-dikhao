import { motion } from "framer-motion";
import { FaGamepad, FaFilm, FaMusic } from "react-icons/fa";

const InterestCard = ({ name, icon: Icon }) => {
  return (
    <motion.div
      className="bg-black/50 rounded-xl p-6 border-2 border-neon-green/50 hover:border-neon-pink shadow-[0_0_10px_rgba(0,255,255,0.4)] transition-all will-change-transform-opacity"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      whileHover={{ scale: 1.05 }}
    >
      <div className="flex items-center mb-4">
        <div className="p-3 rounded-lg bg-neon-green/20 mr-4 text-neon-pink">
          <Icon size={24} />
        </div>
        <h3
          className="font-['Orbitron'] text-xl"
          style={{ color: "var(--neon-yellow)" }}
        >
          {name}
        </h3>
      </div>
    </motion.div>
  );
};

const Interests15 = ({ interests = [] }) => {
  // Map interests to icons
  const iconMap = {
    Gaming: FaGamepad,
    "Sci-Fi Movies": FaFilm,
    "Music Production": FaMusic,
  };

  return (
    <section id="interests" className="py-24 ">
      <div className="max-w-6xl mx-auto px-6">
        <motion.h2
          className="text-4xl md:text-5xl font-['Orbitron'] font-bold text-center mb-16 will-change-transform-opacity"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{
            background:
              "linear-gradient(to right, var(--neon-green), var(--neon-pink))",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            color: "var(--neon-green)",
          }}
        >
          Personal Interests
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {interests.map((interest, i) => (
            <InterestCard
              key={i}
              name={interest}
              icon={iconMap[interest] || FaGamepad}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Interests15;
