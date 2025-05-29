import { motion } from "framer-motion";
import { FiExternalLink, FiGithub } from "react-icons/fi";

const ProjectCard = ({ title, description, tags, liveURI, github }) => {
  console.log(liveURI)
  return (
    <motion.div
      className="bg-gray-900/50 rounded-xl overflow-hidden border border-gray-800 hover:border-cyan-400/50 transition-colors group relative"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -5 }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-900/10 to-purple-900/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>

      <div className="p-6">
        <h3 className="text-xl font-bold mb-2 text-cyan-400">{title}</h3>
        <p className="text-gray-400 mb-4">{description}</p>

        <div className="flex flex-wrap gap-2 mb-6">
          {tags.map((tag, i) => (
            <span
              key={i}
              className="px-3 py-1 bg-gray-800 text-cyan-400 text-xs font-mono rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex space-x-4">
          {github && (
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center text-gray-400 hover:text-cyan-400 transition-colors"
            >
              <FiGithub className="mr-2" /> CODE
            </a>
          )}
          {liveURI && (
            <a
              href={liveURI}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center text-gray-400 hover:text-cyan-400 transition-colors"
            >
              <FiExternalLink className="mr-2" /> LIVE
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
};

const Projects6 = ({ projects = [] }) => {
  console.log(projects)
  return (
    <section id="projects" className="py-20 border-b border-gray-800">
      <div className="max-w-6xl mx-auto px-6">
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-center mb-16 text-purple-400 tracking-wider"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          RECENT WORKS
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={i} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects6;
