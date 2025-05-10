// File: client/src/data/templates/template2/src/components/T2_Header.jsx
import React, { useState } from "react";
import { FaCode, FaBars, FaTimes } from "react-icons/fa";

const T2_Header = ({ name }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo/Brand */}
        <div className="flex items-center space-x-3">
          <FaCode size={28} className="text-blue-200" />
          <span className="font-bold text-xl tracking-wide text-white">
            {name}'s Portfolio
          </span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex space-x-6">
          <a
            href="#skills"
            className="hover:text-blue-200 transition duration-300 font-medium"
          >
            Skills
          </a>
          <a
            href="#projects"
            className="hover:text-blue-200 transition duration-300 font-medium"
          >
            Projects
          </a>
          <a
            href="#experience"
            className="hover:text-blue-200 transition duration-300 font-medium"
          >
            Experience
          </a>
          <a
            href="#contact"
            className="hover:text-blue-200 transition duration-300 font-medium"
          >
            Contact
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-white focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden bg-blue-700 px-4 py-3">
          <div className="flex flex-col space-y-3">
            <a
              href="#skills"
              className="hover:text-blue-200 transition duration-300 py-2"
              onClick={() => setIsOpen(false)}
            >
              Skills
            </a>
            <a
              href="#projects"
              className="hover:text-blue-200 transition duration-300 py-2"
              onClick={() => setIsOpen(false)}
            >
              Projects
            </a>
            <a
              href="#experience"
              className="hover:text-blue-200 transition duration-300 py-2"
              onClick={() => setIsOpen(false)}
            >
              Experience
            </a>
            <a
              href="#contact"
              className="hover:text-blue-200 transition duration-300 py-2"
              onClick={() => setIsOpen(false)}
            >
              Contact
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default T2_Header;
