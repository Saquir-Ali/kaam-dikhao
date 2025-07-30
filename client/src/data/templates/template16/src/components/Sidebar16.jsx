// src/templates/template16/Sidebar16.jsx
import {
  FiGithub,
  FiLinkedin,
  FiTwitter,
  FiMail,
  FiPhone,
  FiMapPin,
} from "react-icons/fi";

const iconMap = {
  github: FiGithub,
  linkedin: FiLinkedin,
  twitter: FiTwitter,
};

const Sidebar16 = ({ user }) => (
  <aside className="hidden lg:flex flex-col w-[270px] bg-gradient-to-b from-blue-950/80 via-gray-900/90 to-gray-700/90 border-r border-gray-800 shadow-2xl px-8 py-10 fixed h-full left-0 top-0 z-30 backdrop-blur-md">
    {/* Avatar section */}
    <div className="flex flex-col items-center gap-3">
      <div className="w-24 h-24 rounded-full border-4 border-gradient-to-br from-pink-500 via-blue-500 to-cyan-400 bg-gray-800/70 shadow-lg flex items-center justify-center text-4xl font-bold text-pink-300 uppercase select-none">
        {user.name
          .split(" ")
          .map((p) => p[0])
          .join("")
          .slice(0, 2)}
      </div>
      <h1 className="text-center text-xl font-extrabold">{user.name}</h1>
      <div className="text-center text-indigo-400 font-bold tracking-wide text-sm">
        {user.role}
      </div>
      <div className="flex items-center justify-center text-gray-400 text-xs mb-1">
        <FiMapPin className="mr-1" /> {user.location}
      </div>
    </div>
    {/* About */}
    <p className="mt-7 mb-8 text-base text-gray-300 text-center">{user.about}</p>
    {/* Contact */}
    <div className="flex flex-col items-center gap-2 mt-auto mb-6">
      <a
        className="flex items-center gap-2 text-sm text-gray-300 hover:text-cyan-400 transition"
        href={`mailto:${user.email}`}
      >
        <FiMail /> {user.email}
      </a>
      <a
        className="flex items-center gap-2 text-sm text-gray-300 hover:text-cyan-400 transition"
        href={`tel:${user.phone}`}
      >
        <FiPhone /> {user.phone}
      </a>
    </div>
    {/* Socials */}
    <div className="flex gap-5 justify-center text-gray-400 mb-3">
      {user.socials.map((s, i) => {
        const Icon = iconMap[s.platform.toLowerCase()];
        return Icon ? (
          <a
            key={i}
            href={s.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={s.platform}
            className="hover:text-pink-400 transition"
          >
            <Icon size={21} />
          </a>
        ) : null;
      })}
    </div>
    <div className="text-xs text-gray-500 text-center mt-1">
      &copy; 2025 <span className="font-bold">NextLayer</span>
    </div>
  </aside>
);

export default Sidebar16;
