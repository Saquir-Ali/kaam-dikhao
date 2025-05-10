import React from "react";
import * as FaIcons from "react-icons/fa";
import { FaLink } from "react-icons/fa";

const T2_Footer = ({ social = [], name }) => {
  const renderIcon = (platform) => {
    const iconKey = `Fa${
      platform.charAt(0).toUpperCase() + platform.slice(1).toLowerCase()
    }`;
    return FaIcons[iconKey] || FaLink;
  };

  return (
    <footer id="contact" className="bg-gray-200 text-white py-16">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Let's Connect
          </h2>
          <div className="w-20 h-1 bg-blue-500 mx-auto mb-6"></div>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            I'm always open to discussing new opportunities or creative
            projects.
          </p>
        </div>

        <div className="flex justify-center gap-6 mb-12">
          {social.map(({ platform, url }, idx) => {
            const Icon = renderIcon(platform.trim().toLowerCase());
            const isEmail = platform.toLowerCase() === "email";
            const href = isEmail ? `mailto:${url}` : url;
            return (
              <a
                key={idx}
                href={href}
                target={isEmail ? "_self" : "_blank"}
                rel="noopener noreferrer"
                className="bg-gray-500 hover:bg-blue-600 text-white p-4 rounded-full transition-all duration-300 hover:scale-110"
                aria-label={platform}
              >
                <Icon className="text-xl" />
              </a>
            );
          })}
        </div>

        <div className="border-t border-gray-600 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            &copy; {new Date().getFullYear()} {name || "Your Name"}. All rights
            reserved.
            <span className="block mt-1">
              Built with React and Tailwind CSS
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default T2_Footer;
