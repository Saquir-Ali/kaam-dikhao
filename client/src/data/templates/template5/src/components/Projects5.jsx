import { motion } from "framer-motion";
import { FiExternalLink, FiGithub } from "react-icons/fi";
import usePreviewImage from "../../../../../../hooks/usePreviewImage";

const ProjectCard = ({ title, description, tags, liveURI, github, image }) => {
  const previewUrl = usePreviewImage(image);
  return (
    <motion.div
      className="rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow group"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -5 }}
    >
      <div
        className="relative h-64 overflow-hidden"
        style={{ backgroundImage: previewUrl ? `url(${previewUrl})` : undefined, backgroundSize: 'cover', backgroundPosition: 'center' }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-pink-500/10 to-purple-500/10 group-hover:opacity-0 transition-opacity"></div>
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors"></div>
        <div className="absolute inset-0 flex items-end p-6">
          <h3 className="text-2xl font-bold text-pink-300">{title}</h3>
        </div>
      </div>

      <div className="p-6">
        <p className="text-gray-600 mb-4">{description}</p>

        <div className="flex flex-wrap gap-2 mb-6">
          {tags.map((tag, i) => (
            <span
              key={i}
              className="px-3 py-1 bg-pink-100 text-pink-600 text-xs font-medium rounded-full"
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
              className="flex items-center text-gray-500 hover:text-pink-500 transition-colors"
            >
              <FiGithub className="mr-2" /> Code
            </a>
          )}
          {liveURI && (
            <a
              href={liveURI}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center text-gray-500 hover:text-pink-500 transition-colors"
            >
              <FiExternalLink className="mr-2" /> Live Demo
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
};

const Projects5 = ({ projects = [] }) => {
  return (
    <section id="projects" className="relative py-20 ">
      <div className="max-w-6xl mx-auto px-6">
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-gray-600">Featured</span>{" "}
          <span className="text-pink-500">Projects</span>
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

export default Projects5;
