import { motion } from "framer-motion";
import { FiGithub, FiExternalLink } from "react-icons/fi";

const ProjectCard = ({ title, description, tags,  liveURI, github }) => {
  return (
    <motion.div
      className="project-card bg-gray-900/50 rounded-xl border border-gray-800 overflow-hidden relative group"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -10 }}
    >
      <div className="p-6 relative z-10">
        <h3 className="text-xl font-bold text-gray-100 mb-2">{title}</h3>
        <p className="text-gray-400 mb-4">{description}</p>

        <div className="flex flex-wrap gap-2 mb-6">
          {tags.map((tag, i) => (
            <span
              key={i}
              className="px-3 py-1 bg-black text-rose-400 text-xs font-mono rounded-full border border-rose-400/30"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex gap-4">
          {github && (
            <motion.a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center text-gray-400 hover:text-rose-400 transition-colors"
              whileHover={{ x: 3 }}
            >
              <FiGithub className="mr-2" /> Code
            </motion.a>
          )}
          {liveURI && (
            <motion.a
              href={liveURI}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center text-gray-400 hover:text-rose-400 transition-colors"
              whileHover={{ x: 3 }}
            >
              <FiExternalLink className="mr-2" /> Live
            </motion.a>
          )}
        </div>
      </div>

      {/* Hover glow effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
    </motion.div>
  );
};

const Projects8 = ({ projects = [] }) => {
  return (
    <section id="projects" className="py-20 px-6 bg-black/50 relative">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          className="text-4xl font-bold mb-16 text-center text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-violet-600"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          Featured Projects
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <ProjectCard key={i} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects8;
