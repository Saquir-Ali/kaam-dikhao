import React from "react";
import { FaCheckCircle } from "react-icons/fa";

const T2_Skills = ({ skills = [] }) => (
  <section id="skills" className="py-24 bg-gradient-to-b from-white to-gray-50">
    <div className="max-w-6xl mx-auto px-4">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-gray-900 mb-4">My Skills</h2>
        <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
        {skills.map((skill, i) => (
          <div
            key={i}
            className="bg-white p-5 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-200 flex items-center"
          >
            <FaCheckCircle className="mr-3 text-blue-500 flex-shrink-0" />
            <span className="text-gray-800 font-medium">{skill.name}</span>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default T2_Skills;
