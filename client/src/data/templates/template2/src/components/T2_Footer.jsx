// File: client/src/data/templates/template2/src/components/T2_Footer.jsx
import React from "react";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

const T2_Footer = ({ social = {}, name }) => (
  <footer id="contact" className="bg-gray-900 text-gray-300 py-10">
    <div className="max-w-6xl mx-auto px-4 text-center">
      <p className="text-2xl font-semibold mb-4">Get in Touch</p>
      <p className="mb-6">
        Feel free to reach out via email or connect on social media.
      </p>
      <div className="flex justify-center gap-8 text-2xl mb-8">
        {social.github && (
          <a
            href={social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-cyan-400 transition duration-200"
          >
            <FaGithub />
          </a>
        )}
        {social.linkedin && (
          <a
            href={social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-cyan-400 transition duration-200"
          >
            <FaLinkedin />
          </a>
        )}
        {social.email && (
          <a
            href={`mailto:${social.email}`}
            className="hover:text-cyan-400 transition duration-200"
          >
            <FaEnvelope />
          </a>
        )}
      </div>
      <p className="text-sm text-gray-500">
        &copy; {new Date().getFullYear()} {name || "Your Name"}. Design inspired
        by modern trends.
      </p>
    </div>
  </footer>
);

export default T2_Footer;
