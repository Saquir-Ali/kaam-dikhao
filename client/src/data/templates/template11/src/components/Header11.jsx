import { motion } from "framer-motion";

const commands = [
  { label: "/scan skills", target: "skills" },
  { label: "/query projects", target: "projects" },
  { label: "/uplink contact", target: "contact" },
];

const Header11 = ({ activeCommand  , name }) => {
  return (
    <header className="text-sm md:text-base font-mono tracking-wide border-b border-cyan-700/20 pb-1 mt-4">
      <motion.div
        className="flex flex-wrap gap-4 items-center justify-start"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <span className="text-cyan-400">{name}@terminal:</span>

        {commands.map((cmd, index) => (
          <motion.a
            key={index}
            href={`#${cmd.target}`}
            className={`hover:text-magenta-400 transition-all duration-200 ${
              activeCommand === cmd.target
                ? "text-magenta-400 underline underline-offset-4"
                : "text-cyan-300"
            }`}
            whileHover={{ scale: 1.05 }}
          >
            {cmd.label}
          </motion.a>
        ))}
      </motion.div>
    </header>
  );
};

export default Header11;
