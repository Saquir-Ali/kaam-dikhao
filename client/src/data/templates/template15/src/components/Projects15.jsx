import { motion } from "framer-motion";
import { FiExternalLink, FiGithub } from "react-icons/fi";
import usePreviewImage from "../../../../../../hooks/usePreviewImage";

const ProjectCard = ({ title, description, tags, liveURI, github, image }) => {
  const previewUrl = usePreviewImage(image);
  return (
    <motion.div
      className="relative bg-black/50 rounded-2xl overflow-hidden border-2 border-neon-blue/50 hover:border-neon-pink shadow-[0_0_15px_rgba(0,255,255,0.5)] transition-all group"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      whileHover={{ scale: 1.05 }}
    >
      <div
        className="relative h-64 overflow-hidden bg-cover bg-center"
        style={{
          backgroundImage: `url(${previewUrl || ''})`,
        }}
      >
        {/* Overlay Gradients */}
        <div className="absolute inset-0 bg-gradient-to-tr from-neon-pink/30 to-neon-blue/30"></div>
        <div className="absolute inset-0 bg-black/50 group-hover:opacity-0 transition-opacity duration-300"></div>
        {/* Hover Content */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-tr from-neon-blue/70 to-neon-pink/70">
          <div className="text-center p-6">
            <h3 className="text-2xl font-['Orbitron'] font-bold text-neon-yellow mb-3">
              {title}
            </h3>
            <p
              className="font-['Roboto_Mono']"
              style={{ color: "var(--neon-blue)" }}
            >
              {description}
            </p>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="flex flex-wrap gap-3 mb-5">
          {tags.map((tag, i) => (
            <span
              key={i}
              className="px-4 py-1 bg-neon-blue/20 text-neon-green text-xs font-['Orbitron'] rounded-full border border-neon-green/50"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex space-x-6">
          {github && (
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center text-neon-blue hover:text-neon-pink transition-colors"
            >
              <FiGithub className="mr-2" /> Code
            </a>
          )}
          {liveURI && (
            <a
              href={liveURI}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center text-neon-blue hover:text-neon-pink transition-colors"
            >
              <FiExternalLink className="mr-2" /> Live Demo
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
};

const Projects15 = ({ projects = [] }) => {
  return (
    <section id="projects" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <motion.h2
          className="text-4xl md:text-5xl font-['Orbitron'] font-bold text-center mb-16 will-change-transform-opacity"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{
            background:
              "linear-gradient(to right, var(--neon-blue), var(--neon-pink))",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            color: "var(--neon-blue)",
          }}
        >
          Featured Projects
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {projects.map((project, i) => (
            <ProjectCard key={i} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects15;
