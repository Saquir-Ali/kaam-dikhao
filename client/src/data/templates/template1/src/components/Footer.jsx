import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

const Footer = ({ social = {} }) => (
  <footer id="contact" className="bg-gray-800 text-white py-8">
    <div className="max-w-6xl mx-auto px-4 text-center space-y-4">
      <p className="text-lg">Let's connect 👋</p>
      <div className="flex justify-center gap-6 text-xl">
        {social.github && (
          <a href={social.github} className="hover:text-indigo-400">
            <FaGithub />
          </a>
        )}
        {social.linkedin && (
          <a href={social.linkedin} className="hover:text-indigo-400">
            <FaLinkedin />
          </a>
        )}
        {social.email && (
          <a href={`mailto:${social.email}`} className="hover:text-indigo-400">
            <FaEnvelope />
          </a>
        )}
      </div>
      <p className="text-sm text-gray-400">
        © {new Date().getFullYear()} {social.name || "Your Name"}. All rights reserved.
      </p>
    </div>
  </footer>
);

export default Footer;
