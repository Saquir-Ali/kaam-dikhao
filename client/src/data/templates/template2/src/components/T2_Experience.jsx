// File: client/src/data/templates/template2/src/components/T2_Experience.jsx
import React from "react";

const T2_Experience = ({ experience = [] }) => (
  <section
    id="experience"
    className="py-24 bg-gradient-to-b from-gray-50 to-white"
  >
    <div className="max-w-6xl mx-auto px-4">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-gray-900 mb-4">
          Work Experience
        </h2>
        <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
      </div>

      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-8 h-full w-0.5 bg-blue-200 transform -translate-x-1/2"></div>

        <div className="space-y-12">
          {experience.map((job, i) => (
            <div key={i} className="relative pl-16">
              {/* Timeline Dot */}
              <div className="absolute left-8 top-1 w-5 h-5 bg-blue-600 rounded-full border-4 border-white transform -translate-x-1/2 shadow-md"></div>

              <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-100">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline mb-2">
                  <h3 className="text-xl font-bold text-gray-800">
                    {job.role}
                  </h3>
                  <span className="text-sm text-blue-600 font-medium">
                    {job.time}
                  </span>
                </div>
                <p className="text-blue-700 font-medium mb-3">{job.company}</p>
                {job.description && (
                  <p className="text-gray-600 leading-relaxed">
                    {job.description}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default T2_Experience;
