import { FiArrowUp, FiGithub, FiTwitter, FiLinkedin } from "react-icons/fi";

const platformIcons = {
  github: FiGithub,
  linkedin: FiLinkedin,
  twitter: FiTwitter,
};

const Footer9 = ({ social = [], name = "" }) => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-neutral-900 text-gray-400 text-sm border-t border-neutral-800">
      <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Left: Copyright */}
        <div>
          © {currentYear}{" "}
          <span className="font-semibold text-white">{name}</span>
        </div>

        {/* Center: Social links */}
        <div className="flex gap-6">
          {social.map((item, i) => {
            const Icon = platformIcons[item.platform];
            if (!Icon) return null;

            return (
              <a
                key={i}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-pink-400 transition"
              >
                {item.platform}
              </a>
            );
          })}
        </div>

        {/* Right: Scroll to Top */}
        <button
          onClick={scrollToTop}
          className="flex items-center gap-1 hover:text-pink-400 transition"
        >
          scroll to top <FiArrowUp size={14} />
        </button>
      </div>
    </footer>
  );
};

export default Footer9;
