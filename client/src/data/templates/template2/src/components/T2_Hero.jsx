// File: client/src/data/templates/template2/src/components/T2_Hero.jsx
import React from "react";

const T2_Hero = ({ name, title, bio }) => (
  <section id="about" className="py-24 bg-white">
    <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-10 items-center">
      {/* Text Content */}
      <div className="text-left">
        <h1 className="text-5xl font-bold text-gray-800 mb-3">{name}</h1>
        <h2 className="text-2xl text-cyan-600 font-semibold mb-5">{title}</h2>
        <p className="text-lg text-gray-600 leading-relaxed">{bio}</p>
        {/* Optional Button */}
        <div className="mt-6">
          <a
            href="#contact"
            className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-6 rounded transition duration-300"
          >
            Get In Touch
          </a>
        </div>
      </div>
      {/* Image Placeholder - Replace with an actual image component if needed */}
      <div className="flex justify-center items-center">
        {/* You can place an <img /> tag here or a more complex image component */}
        <div className="w-64 h-64 md:w-80 md:h-80 bg-gradient-to-br from-cyan-100 to-blue-200 rounded-full flex items-center justify-center shadow-xl">
          <span className="text-gray-500 text-xl italic">Your Image Here</span>
        </div>
      </div>
    </div>
  </section>
);

export default T2_Hero;
