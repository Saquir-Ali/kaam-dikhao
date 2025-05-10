// File: client/src/data/templates/template2/src/components/T2_Projects.jsx
import React from "react";

const ProjectCard = ({ title, description, link }) => {
  return (
    <>
      <h3 className="text-2xl font-bold text-gray-800 mb-3">{title}</h3>
      <p className="text-gray-600 mb-6 leading-relaxed">{description}</p>
      {link && link !== "#" && (
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium transition duration-300 group"
        >
          View Project
          <span className="ml-2 group-hover:translate-x-1 transition-transform duration-300">
            &rarr;
          </span>
        </a>
      )}
    </>
  );
};

const T2_Projects = ({ projects = [] }) => (
  <section
    id="projects"
    className="py-24 bg-gradient-to-b from-gray-50 to-white"
  >
    <div className="max-w-6xl mx-auto px-4">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-gray-900 mb-4">My Projects</h2>
        <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 border border-gray-100 flex flex-col transform hover:-translate-y-1 transition-transform duration-300"
          >
            <ProjectCard key={index} {...project} />
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default T2_Projects;
