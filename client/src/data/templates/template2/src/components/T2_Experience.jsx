// File: client/src/data/templates/template2/src/components/T2_Experience.jsx
import React from "react";

const T2_Experience = ({ experience = [] }) => (
  <section
    id="experience"
    className="py-20 bg-gradient-to-br from-gray-50 to-cyan-50"
  >
    {" "}
    {/* Light gradient bg */}
    <div className="max-w-4xl mx-auto px-4">
      <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
        Career Journey
      </h2>
      <div className="relative border-l-2 border-cyan-300 ml-4 space-y-10">
        {" "}
        {/* Timeline line */}
        {experience.map((job, i) => (
          <div key={i} className="relative pl-8">
            {/* Timeline Dot */}
            <div className="absolute -left-[calc(0.5rem+1px)] top-1 w-4 h-4 bg-cyan-500 rounded-full border-2 border-white"></div>
            <h3 className="text-xl font-bold text-gray-800">{job.role}</h3>
            <p className="text-cyan-700 font-semibold">{job.company}</p>
            <p className="text-sm text-gray-500 mb-2">{job.time}</p>
            {/* Optional: Add job.description if available in your data */}
            {/* <p className="text-gray-600">{job.description || 'Key responsibilities and achievements.'}</p> */}
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default T2_Experience;
