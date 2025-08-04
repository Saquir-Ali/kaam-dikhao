import React from "react";
import * as FaIcons from "react-icons/fa";
import { FaLink } from "react-icons/fa";
import { FiHeart } from "react-icons/fi";

const T2_Footer = ({ social = [], name = "Your Name" }) => {
  const renderIcon = (platform) => {
    const iconKey = `Fa${platform.charAt(0).toUpperCase() + platform.slice(1).toLowerCase()}`;
    return FaIcons[iconKey] || FaLink;
  };

  return (
    <footer id="contact" className="bg-gray-200 text-gray-900 py-16">
      <div className="max-w-6xl mx-auto px-6 sm:px-12">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Let's Connect</h2>
          <div className="w-20 h-1 bg-blue-500 mx-auto mb-6"></div>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">
            I'm always open to discussing new opportunities or creative projects.
          </p>
        </div>

        <div className="flex justify-center gap-6 mb-12">
          {social.map(({ platform, url }, idx) => {
            const Icon = renderIcon(platform.trim());
            const isEmail = platform.toLowerCase() === "email";
            const href = isEmail ? `mailto:${url}` : url;
            return (
              <a
                key={idx}
                href={href}
                target={isEmail ? "_self" : "_blank"}
                rel="noopener noreferrer"
                className="bg-blue-600 text-white p-4 rounded-full transition-transform duration-300 hover:scale-110 hover:bg-blue-700"
                aria-label={platform}
              >
                <Icon className="text-xl" />
              </a>
            );
          })}
        </div>

        {/* Attribution Section */}
        <div className="border-t border-gray-400 pt-8 text-center text-gray-700">
          <p className="font-mono text-sm flex justify-center items-center gap-1 flex-wrap">
            <span className="font-semibold">{name}'s Portfolio — Made with</span>
            <FiHeart className="text-pink-500" aria-label="heart" />
            <span>
              and{" "}
              <a
                href="https://www.nextlayertech.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-pink-500 text-blue-700"
                aria-label="Visit NextLayer website"
              >
                NextLayer
              </a>
            </span>
          </p>
          <p className="mt-2">
            &copy; {new Date().getFullYear()}. All rights reserved.
          </p>
          <p className="mt-1 text-xs text-gray-500">
            Built with React and Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
};

export default T2_Footer;
