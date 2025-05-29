import { motion } from "framer-motion";
import { FiGithub, FiExternalLink } from "react-icons/fi";

const ProjectNode = ({ title, description, tags, liveURI, github, image }) => {
  return (
    <motion.div
      className="relative bg-black border border-cyan-800/40 rounded-lg p-5 w-full shadow-md shadow-cyan-500/10 hover:shadow-magenta-500/20 transition-all duration-300"
      whileHover={{ scale: 1.03 }}
    >
      <h3 className="text-cyan-300 font-mono font-semibold mb-2">{title}</h3>
      <p className="text-sm text-gray-400 mb-3">{description}</p>

      <div className="flex flex-wrap gap-2 mb-3">
        {tags.map((tag, i) => (
          <span
            key={i}
            className="bg-gradient-to-r from-cyan-600 to-magenta-600 text-white text-xs px-2 py-1 rounded-full font-mono"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="flex gap-4 text-magenta-400 text-sm">
        {liveURI && (
          <a
            href={liveURI}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 hover:underline"
          >
            Live <FiExternalLink size={14} />
          </a>
        )}
        {github && (
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 hover:underline"
          >
            GitHub <FiGithub size={14} />
          </a>
        )}
      </div>
    </motion.div>
  );
};

const Projects11 = ({ projects = [] }) => {
  return (
    <section id="projects" className="scroll-mt-20 relative">
      <motion.h2
        className="text-xl md:text-2xl font-mono text-cyan-200 mb-6"
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        /query.projects
      </motion.h2>

      {/* SVG Neural Connections */}
      <svg className="absolute top-0 left-0 w-full h-full pointer-events-none z-0">
        {projects.map((_, i) => {
          if (i === projects.length - 1) return null;
          return (
            <line
              key={i}
              x1={`${(i + 0.5) * 33}%`}
              y1="20"
              x2={`${(i + 1.5) * 33}%`}
              y2="160"
              stroke="url(#glowLine)"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          );
        })}
        <defs>
          <linearGradient id="glowLine" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00ffff" />
            <stop offset="100%" stopColor="#ff00ff" />
          </linearGradient>
        </defs>
      </svg>

      {/* Project Nodes */}
      <div className="grid md:grid-cols-2 gap-10 relative z-10">
        {projects.map((project, index) => (
          <ProjectNode key={index} {...project} />
        ))}
      </div>
    </section>
  );
};

export default Projects11;
