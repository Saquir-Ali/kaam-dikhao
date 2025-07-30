// src/templates/template16/About16.jsx
import { FiSmile } from "react-icons/fi";

const About16 = ({ user }) => (
  <section className="max-w-2xl mx-auto text-center">
    <h2 className="text-2xl sm:text-3xl font-bold mb-4 flex items-center justify-center gap-2 bg-gradient-to-r from-pink-400 to-cyan-300 bg-clip-text text-transparent">
      <FiSmile className="inline" /> Welcome!
    </h2>
    <p className="text-lg text-gray-200 mb-4">{user.about}</p>
    <div className="inline-block px-5 py-1.5 rounded-full bg-gradient-to-r from-blue-900 to-gray-800 text-cyan-400 font-medium shadow mt-3">
      {user.role} based in {user.location}
    </div>
  </section>
);

export default About16;
