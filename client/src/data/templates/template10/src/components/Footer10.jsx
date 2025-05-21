import { FiArrowUp } from "react-icons/fi";

const Footer10 = ({ social = [], name = "" }) => {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="pt-10 border-t border-neutral-800 text-sm text-gray-400 text-center">
      <div className="flex flex-col items-center gap-3">
        <div className="w-24 h-1 bg-gradient-to-r from-pink-500 via-fuchsia-500 to-purple-500 rounded-full mb-2" />
        <div>
          &copy; {year} <span className="text-white font-semibold">{name}</span>
          . All rights reserved.
        </div>
        <button
          onClick={scrollToTop}
          className="text-pink-400 hover:text-pink-300 transition flex items-center gap-1 mt-1"
        >
          Scroll to top <FiArrowUp size={14} />
        </button>
      </div>
    </footer>
  );
};

export default Footer10;
