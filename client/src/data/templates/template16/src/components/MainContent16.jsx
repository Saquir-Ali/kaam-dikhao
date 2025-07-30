// src/templates/template16/MainContent16.jsx
import React, { useState } from "react";
import About16 from "./About16";
import Skills16 from "./Skills16";
import Footer16 from "./Footer16";
import {
  FiUser,
  FiBriefcase,
  FiBookOpen,
  FiMail,
} from "react-icons/fi";

const NAVS = [
  { id: "about", label: "About", icon: <FiUser /> },
  { id: "resume", label: "Resume", icon: <FiBriefcase /> },
  { id: "portfolio", label: "Portfolio", icon: <FiBookOpen /> },
  { id: "contact", label: "Contact", icon: <FiMail /> },
];

const MainContent16 = ({ user }) => {
  const [tab, setTab] = useState("about");
  return (
    <div className="flex-1 flex flex-col min-w-0 lg:ml-[270px]">
      {/* Top nav */}
      <nav className="flex gap-2 sm:gap-5 px-4 sm:px-12 py-6 border-b border-gray-800 bg-gradient-to-r from-gray-950/90 to-gray-900/80 sticky top-0 z-10 overflow-x-auto shadow">
        {NAVS.map((nav) => (
          <button
            key={nav.id}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition-all outline-none text-sm ${
              tab === nav.id
                ? "bg-gradient-to-r from-pink-600 to-cyan-500 text-white shadow-lg"
                : "text-gray-300 hover:bg-gray-800/70 hover:text-pink-400"
            }`}
            onClick={() => setTab(nav.id)}
          >
            {nav.icon} {nav.label}
          </button>
        ))}
      </nav>

      <main className="flex-1 w-full px-2 sm:px-8 py-7 max-w-5xl mx-auto transition-all duration-600">
        {tab === "about" && <About16 user={user} />}
        {tab === "resume" && <Skills16 user={user} />}
        {tab === "portfolio" && (
            <div className="text-center text-xl py-10 text-gray-400">
              {/* Add your future Portfolio/Project grid here */}
              <span>Coming soon! 🚀</span>
            </div>
        )}
        {tab === "contact" && (
          <div className="flex flex-col items-center justify-center py-12 gap-4">
            <h2 className="text-3xl font-bold mb-3  bg-gradient-to-r from-pink-500 to-cyan-400 bg-clip-text text-transparent">Contact</h2>
            <a href={`mailto:${user.email}`}
               className="flex items-center gap-2 px-7 py-3 rounded-full bg-gradient-to-r from-pink-600 to-cyan-400 text-white font-bold shadow-md hover:-translate-y-1 hover:shadow-xl transition">
              <FiMail size={22} /> {user.email}
            </a>
            <div className="opacity-60">Or reach out at {user.phone}</div>
          </div>
        )}
      </main>
      <Footer16 name={user.name} />
    </div>
  );
};

export default MainContent16;
