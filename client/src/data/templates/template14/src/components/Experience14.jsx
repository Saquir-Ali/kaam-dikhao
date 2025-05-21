import { motion } from "framer-motion";

const ExperienceItem = ({ role, company, duration, description, index }) => {
  return (
    <motion.div
      className="relative pl-10 pb-10 border-l-2 border-[rgba(147,51,234,0.4)] group"
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.15, ease: "easeOut" }}
    >
      {/* Timeline Marker */}
      <div className="absolute -left-3 top-0 w-6 h-6 rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 shadow-lg shadow-purple-500/30 group-hover:scale-110 transition-transform duration-300" />
      <div className="absolute -left-2 top-1 w-4 h-4 rounded-full bg-white animate-ping opacity-50 group-hover:opacity-75" />

      {/* Card */}
      <motion.div
        className="relative bg-[rgba(26,26,46,0.7)] backdrop-blur-md border border-[rgba(255,255,255,0.1)] rounded-xl p-5 shadow-lg hover:shadow-purple-500/30 transition-all"
        whileHover={{ y: -5, scale: 1.02 }}
      >
        {/* Glow effect on hover */}
        <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-purple-500/20 to-pink-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        <h3 className="text-lg sm:text-xl font-bold text-white mb-2">{role}</h3>
        <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-sm mb-3">
          <span className="text-purple-300 font-medium">{company}</span>
          <span className="hidden sm:block text-gray-400">•</span>
          <span className="text-gray-300">{duration}</span>
        </div>
        <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
          {description}
        </p>
      </motion.div>
    </motion.div>
  );
};

const Experience14 = ({ experience = [] }) => {
  return (
    <section
      id="experience"
      className="scroll voyez-mt-24 py-16 px-4 sm:px-8 md:px-16 lg:px-24 text-white"
    >
      <motion.div
        className="max-w-5xl mx-auto"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex items-center gap-3 mb-10">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
            Experience
          </h2>
          <div className="flex-1 h-px bg-gradient-to-r from-purple-500/50 via-pink-500/50 to-blue-500/50" />
        </div>

        <div className="space-y-8">
          {experience.map((exp, index) => (
            <ExperienceItem key={index} {...exp} index={index} />
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Experience14;
