// utils/iconUtils.jsx

import * as FiIcons from "react-icons/fi";
import * as FaIcons from "react-icons/fa";
import * as MdIcons from "react-icons/md";
import * as IoIcons from "react-icons/io5";
import * as RiIcons from "react-icons/ri";
import * as BsIcons from "react-icons/bs";
import * as GiIcons from "react-icons/gi";
import * as TbIcons from "react-icons/tb";
import * as LuIcons from "react-icons/lu";
import * as HiIcons from "react-icons/hi";
import * as CgIcons from "react-icons/cg";
import * as ImIcons from "react-icons/im";
import * as SiIcons from "react-icons/si";
import * as DiIcons from "react-icons/di";

const iconPacks = {
  Fi: FiIcons,
  Fa: FaIcons,
  Md: MdIcons,
  Io: IoIcons,
  Ri: RiIcons,
  Bs: BsIcons,
  Gi: GiIcons,
  Tb: TbIcons,
  Lu: LuIcons,
  Hi: HiIcons,
  Cg: CgIcons,
  Im: ImIcons,
  Si: SiIcons,
  Di: DiIcons,
};

// Convert snake_case / kebab-case / dotted.case → PascalCase
const toPascalCase = (str) =>
  str
    .toLowerCase()
    .replace(/[^a-zA-Z0-9]/g, " ")        // remove dots, dashes, etc.
    .replace(/(?:^|\s)(\w)/g, (_, c) => c.toUpperCase()) // capitalize
    .replace(/\s+/g, "");                // remove spaces

// Emoji checker (unicode only, no letters or digits)
const isEmoji = (str) => /^[^\p{Letter}\p{Number}]{1,2}$/u.test(str);

// Aliases to help resolve real icon names
const iconAliases = {
  "node.js": "nodeJs",
  node: "nodeJs",
  nodejs: "nodeJs",
  js: "javascript",
  ts: "typescript",
  "c++": "cplusplus",
  "c#": "csharp",
  html: "html5",
  css: "css3",
  github: "github",
  git: "gitAlt",
  docker: "docker",
  "next.js": "nextdotjs",
  "react.js": "react",
  reactjs: "react",
  firebase: "firebase",
  vue: "vuejs",
  mysql: "database",
  postgres: "database",
  mongo: "database",
};

export const renderDynamicIcon = (icon, defaultPack = "Fi", size = 36) => {
  if (!icon) return null;

  // JSX component?
  if (typeof icon === "object" && icon.$$typeof) return icon;

  // Emoji?
  if (typeof icon === "string" && isEmoji(icon)) {
    return <span className="text-3xl">{icon}</span>;
  }

  // Normalize string
  const normalizedRaw = icon.trim().toLowerCase();
  const normalizedAlias = iconAliases[normalizedRaw] || normalizedRaw;
  const iconName = toPascalCase(normalizedAlias);

  // Try exact match first
  for (const prefix in iconPacks) {
    const Component = iconPacks[prefix][prefix + iconName];
    if (Component) return <Component size={size} />;
  }

  // Fuzzy partial match if nothing exact found
  for (const prefix in iconPacks) {
    const pack = iconPacks[prefix];
    const match = Object.entries(pack).find(([key]) =>
      key.toLowerCase().includes(iconName.toLowerCase())
    );
    if (match) {
      const [, Component] = match;
      return <Component size={size} />;
    }
  }

  // Fallback default icon
  return <FiIcons.FiTerminal size={size} />;
};
