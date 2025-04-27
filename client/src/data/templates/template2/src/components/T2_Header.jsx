// File: client/src/data/templates/template2/src/components/T2_Header.jsx
import React from "react";
import { FaCode } from "react-icons/fa"; // Different icon example

const T2_Header = ({ name }) => {
  return (
    <header className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <FaCode size={28} />
          <span className="font-bold text-xl tracking-wide">
            {name}'s Portfolio
          </span>
        </div>
        <nav className="space-x-5">
          <a
            href="#skills"
            className="hover:text-cyan-200 transition duration-200"
          >
            Skills
          </a>
          <a
            href="#projects"
            className="hover:text-cyan-200 transition duration-200"
          >
            Projects
          </a>
          <a
            href="#experience"
            className="hover:text-cyan-200 transition duration-200"
          >
            Experience
          </a>
          <a
            href="#contact"
            className="hover:text-cyan-200 transition duration-200"
          >
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
};

export default T2_Header;
