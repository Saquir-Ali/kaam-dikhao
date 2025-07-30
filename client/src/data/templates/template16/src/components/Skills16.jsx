// src/templates/template16/Skills16.jsx
import {
  FiSmartphone,
  FiGlobe,
  FiPenTool,
  FiDatabase,
} from "react-icons/fi";

const iconMap = {
  mobile: <FiSmartphone className="text-pink-400 w-7 h-7" />,
  web: <FiGlobe className="text-cyan-400 w-7 h-7" />,
  design: <FiPenTool className="text-fuchsia-400 w-7 h-7" />,
  backend: <FiDatabase className="text-blue-400 w-7 h-7" />,
};

const Skills16 = ({ user }) => (
  <section>
    <h2 className="text-2xl sm:text-3xl font-bold mb-8 text-center bg-gradient-to-r from-pink-500 to-cyan-400 bg-clip-text text-transparent">
      What I'm Doing
    </h2>
    <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 max-w-4xl mx-auto">
      {user.skills.map((skill, idx) => (
        <div
          key={skill.title}
          className="p-6 bg-gray-800/70 rounded-xl shadow-lg flex gap-4 items-center hover:bg-gray-800/90 hover:scale-105 transition-transform"
        >
          <div>{iconMap[skill.icon]}</div>
          <div>
            <h3 className="font-semibold text-lg text-white mb-1">{skill.title}</h3>
            <p className="text-gray-400 text-[15px]">{skill.description}</p>
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default Skills16;
