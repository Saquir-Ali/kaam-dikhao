// File: client/src/data/templates/template2/src/components/T2_Projects.jsx
import React from "react";
const ProjectCard = ({ title  ,description , link}) => {
  return (
      <>
        {/* Optional: Placeholder for Project Image */}
        {/* <div className="h-40 bg-gray-200 rounded-t-lg mb-4"></div> */}
        <h3 className="text-xl font-bold text-cyan-700 mb-2">
          {title}
        </h3>
        <p className="text-gray-600 mb-4 flex-grow">
          {description}
        </p>
        {link && link !== "#" && (
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:text-blue-800 font-semibold self-start transition duration-200 group" // Align link to start
          >
            View Details{" "}
            <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 ml-1">
              &rarr;
            </span>
          </a>
        )}
      </>
  )
}

const T2_Projects = ({ projects = [] }) => (
  <section id="projects" className="py-20 bg-white">
    <div className="max-w-6xl mx-auto px-4">
      <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
        Featured Projects
      </h2>
      <div className="grid md:grid-cols-2 gap-8">
        {" "}
        {/* Changed to 2 columns */}
        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-lg shadow-lg border border-gray-200 hover:shadow-xl transition-shadow duration-300 flex flex-col"
          >
            <ProjectCard key={index} {...project} />
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default T2_Projects;
