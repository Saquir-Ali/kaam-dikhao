import React from "react";
import * as FaIcons from "react-icons/fa"; // Import all FontAwesome icons
import { FaLink } from "react-icons/fa"; // Fallback icon

const T2_Footer = ({ social = [], name }) => {
  const renderIcon = (platform) => {
    const iconKey = `Fa${platform.charAt(0).toUpperCase() + platform.slice(1).toLowerCase()}`;
    return FaIcons[iconKey] || FaLink;
  };

  return (
    <footer id="contact" className="bg-gray-900 text-gray-300 py-10">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <p className="text-2xl font-semibold mb-4">Get in Touch</p>
        <p className="mb-6">
          Feel free to reach out via email or connect on social media.
        </p>
        <div className="flex justify-center gap-8 text-2xl mb-8">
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
                className="hover:text-cyan-400 transition duration-200"
              >
                <Icon />
              </a>
            );
          })}
        </div>
        <p className="text-sm text-gray-500">
          &copy; {new Date().getFullYear()} {name || "Your Name"}. Design inspired
          by modern trends.
        </p>
      </div>
    </footer>
  );
};

export default T2_Footer;
