import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FiExternalLink, FiGithub } from "react-icons/fi";
import usePreviewImage from "../../../../../../hooks/usePreviewImage";

const ProjectCard = ({ title, description, tags, liveURI, github, image }) => {

 const previewUrl = usePreviewImage(image);

  return (
    <motion.div
      className="bg-gray-900 rounded-xl overflow-hidden border border-gray-800 hover:border-cyan-400/50 transition-colors group"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -5 }}
    >
      <div
        className="relative h-64 overflow-hidden bg-cover bg-center"
        style={{ backgroundImage: previewUrl ? `url(${previewUrl})` : undefined }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-900/30 to-purple-900/30"></div>
        <div className="absolute inset-0 bg-black/30 group-hover:opacity-0 transition-opacity"></div>

        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-br from-cyan-900/70 to-purple-900/70">
          <div className="text-center p-6">
            <h3 className="text-2xl font-bold mb-2">{title}</h3>
            <p className="text-gray-300">{description}</p>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="flex flex-wrap gap-2 mb-4">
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
              <FiGithub className="mr-2" /> Code
            </a>
          )}
          {liveURI && (
            <a
              href={liveURI}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center text-gray-400 hover:text-cyan-400 transition-colors"
            >
              <FiExternalLink className="mr-2" /> Live Demo
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
};

const Projects4 = ({ projects = [] }) => {
  return (
    <section id="projects" className="py-20 bg-gray-950">
      <div className="max-w-6xl mx-auto px-6">
        <motion.h2
          className="text-3xl md:text-4xl font-bold text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-gray-400">Featured</span>{" "}
          <span className="text-cyan-400">Projects</span>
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

export default Projects4;
