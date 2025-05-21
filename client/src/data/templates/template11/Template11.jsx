import { useEffect, useState } from "react";

import Header11 from "./src/components/Header11";
import Hero11 from "./src/components/Hero11";
import Skills11 from "./src/components/Skills11";
import Projects11 from "./src/components/Projects11";
import Footer11 from "./src/components/Footer11";
import Contact11 from "./src/components/Contact11";
import GlitchEffect11 from "./src/components/GlitchEffect11";

import { useSelector } from "react-redux";
import { getParsedSubmissionFieldValues } from "../../../../utils/parseFieldValues.js";

const defaultData = {
  fullName: "Neo Syntax",
  title: "Neural Web Architect",
  bio: "Querying across dimensions to build intelligent, reactive web interfaces. Powered by logic. Trained on curiosity.",
  email: "neo@aiwave.dev",
  skills: [
    { name: "Next.js", level: 92 },
    { name: "WebGL", level: 88 },
    { name: "Rust", level: 74 },
    { name: "AI UX Design", level: 80 },
  ],
  projects: [
    {
      title: "NeuroSynth",
      description:
        "A brain-inspired UI engine with adaptive inputs and predictive flows.",
      tags: ["AI", "Next.js", "Tailwind", "Neural UX"],
      link: "#",
      github: "#",
      image: "/neurosynth.jpg",
    },
    {
      title: "CortexMesh",
      description: "3D neural net visualizer for Web3 protocols.",
      tags: ["Three.js", "WebGL", "Blockchain"],
      link: "#",
      github: "#",
      image: "/cortexmesh.jpg",
    },
  ],
  social: [
    { platform: "github", url: "https://github.com/neo" },
    { platform: "linkedin", url: "https://linkedin.com/in/neo" },
    { platform: "email", url: "neo@aiwave.dev" },
  ],
};

export default function Template11({ data = {} }) {
  const [activeCommand, setActiveCommand] = useState("boot");
  const user = useSelector((state) => state.user.user);
  const parsedFieldValues = getParsedSubmissionFieldValues(user, "11");
  const finalData = { ...defaultData, ...parsedFieldValues, ...data };

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "skills", "projects", "contact"];
      const scrollY = window.scrollY + 100;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (
          el &&
          scrollY >= el.offsetTop &&
          scrollY < el.offsetTop + el.offsetHeight
        ) {
          setActiveCommand(section);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className="min-h-screen bg-black text-cyan-100 font-mono tracking-wide relative overflow-x-hidden"
      style={{ fontFamily: `'JetBrains Mono', monospace` }}
    >
      <GlitchEffect11 />
      {/* Neural Path Animation Layer */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <canvas id="neural-net-bg" className="w-full h-full" />
      </div>

      {/* Cursor Orb */}
      <div
        id="scanner-orb"
        className="fixed w-4 h-4 rounded-full bg-cyan-500 shadow-cyan-500 shadow-md pointer-events-none z-50 transition-all duration-75"
      />

      {/* Main Layout */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-10 space-y-32">
        <Header11 activeCommand={activeCommand} />
        <Hero11
          name={finalData.fullName}
          title={finalData.title}
          bio={finalData.bio}
        />
        <Skills11 skills={finalData.skills} />
        <Projects11 projects={finalData.projects} />
        <Contact11 email={finalData.email} social={finalData.social} />
        <Footer11 name={finalData.fullName} />
      </div>
    </div>
  );
}
