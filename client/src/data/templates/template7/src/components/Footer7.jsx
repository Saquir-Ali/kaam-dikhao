import { FiArrowUp, FiGithub, FiTwitter, FiLinkedin } from "react-icons/fi";

const platformIcons = {
  github: FiGithub,
  linkedin: FiLinkedin,
  twitter: FiTwitter,
};

const Footer7 = ({ social = [], name = "" }) => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-neutral-900 text-gray-400 border-t border-gray-800 text-sm">
      <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left: Copyright */}
        <div>
          © {currentYear}{" "}
          <span className="font-semibold text-white">{name}</span>
        </div>

        {/* Center: Social links */}
        <div className="flex items-center gap-6">
          {social.map((item, i) => {
            const Icon = platformIcons[item.platform] || null;
            if (!Icon) return null;
            return (
              <a
                key={i}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition"
              >
                {item.platform}
              </a>
            );
          })}
        </div>

        {/* Right: Scroll to Top */}
        <button
          onClick={scrollToTop}
          className="flex items-center gap-1 text-white hover:text-green-400 transition"
        >
          scroll to top <FiArrowUp className="mt-[2px]" size={16} />
        </button>
      </div>
    </footer>
  );
};

export default Footer7;
