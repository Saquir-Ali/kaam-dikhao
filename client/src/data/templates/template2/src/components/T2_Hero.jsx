// File: client/src/data/templates/template2/src/components/T2_Hero.jsx
import React from "react";
import profileImage from "../../../../../assets/template1-profile-pic.png"; // Adjust path as needed

const T2_Hero = ({ name, title, bio }) => (
  <section
    id="about"
    className="py-24 bg-gradient-to-br from-blue-50 to-gray-50"
  >
    <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-16 items-center">
      {/* Text Content */}
      <div className="text-left">
        <h1 className="text-5xl font-bold text-gray-900 mb-3 tracking-tight">
          {name}
        </h1>
        <h2 className="text-2xl text-blue-600 font-medium mb-5">{title}</h2>
        <p className="text-lg text-gray-700 leading-relaxed mb-8">{bio}</p>
        {/* Optional Button */}
        <div className="mt-6">
          <a
            href="#contact"
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-8 rounded-lg transition duration-300 shadow-md hover:shadow-lg"
          >
            Get In Touch
          </a>
        </div>
      </div>
      {/* Profile Image */}
      <div className="flex justify-center items-center">
        <div className="relative w-72 h-72">
          <div className="absolute inset-0 bg-gradient-to-tr from-blue-100 to-blue-200 rounded-full shadow-2xl transform rotate-3"></div>
          <div className="absolute inset-0 bg-gradient-to-tr from-blue-400 to-blue-600 rounded-full shadow-2xl transform -rotate-3"></div>
          <img
            src={profileImage}
            alt={name}
            className="absolute inset-0 w-full h-full rounded-full object-cover border-4 border-white shadow-lg"
          />
        </div>
      </div>
    </div>
  </section>
);

export default T2_Hero;
