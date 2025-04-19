import { cn } from "../utils/cn";
import { FaUserCircle } from "react-icons/fa";

const Header = () => {
  return (
    <header className="bg-white shadow-md">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <FaUserCircle size={30} className="text-indigo-600" />
          <span className="font-bold text-lg">MyPortfolio</span>
        </div>
        <nav className="space-x-4">
          <a href="#skills" className="text-gray-600 hover:text-indigo-600">Skills</a>
          <a href="#projects" className="text-gray-600 hover:text-indigo-600">Projects</a>
          <a href="#experience" className="text-gray-600 hover:text-indigo-600">Experience</a>
          <a href="#contact" className="text-gray-600 hover:text-indigo-600">Contact</a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
