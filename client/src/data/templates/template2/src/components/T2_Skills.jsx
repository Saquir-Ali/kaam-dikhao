// File: client/src/data/templates/template2/src/components/T2_Skills.jsx
import React from "react";
import { FaCheckCircle } from "react-icons/fa"; // Example icon

const T2_Skills = ({ skills = [] }) => (
  <section
    id="skills"
    className="py-20 bg-gradient-to-br from-gray-50 to-blue-50"
  >
    {" "}
    {/* Light gradient bg */}
    <div className="max-w-5xl mx-auto px-4">
      <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
        Core Competencies
      </h2>
      <div className="flex flex-wrap justify-center gap-4">
        {skills.map((skill, i) => (
          <span
            key={i}
            className="flex items-center bg-white text-cyan-700 px-5 py-2 rounded-lg shadow-md text-md font-medium border border-cyan-200"
          >
            <FaCheckCircle className="mr-2 text-cyan-500" /> {/* Icon */}
            {skill}
          </span>
        ))}
      </div>
    </div>
  </section>
);

export default T2_Skills;
