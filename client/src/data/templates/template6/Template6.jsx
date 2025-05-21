import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Header6 from "./src/components/Header6";
import Hero6 from "./src/components/Hero6";
import Skills6 from "./src/components/Skills6";
import Projects6 from "./src/components/Projects6";
import About6 from "./src/components/About6";
import Contact6 from "./src/components/Contact6";
import Footer6 from "./src/components/Footer6";
import { useScrollDirection } from "./src/hooks/useScrollDirection";
import { useSelector } from "react-redux";
import { getParsedSubmissionFieldValues } from "../../../../utils/parseFieldValues.js";

const defaultData = {
  fullName: "ALEX CARTER",
  title: "CREATIVE DEVELOPER",
  bio: "Building immersive digital experiences with bleeding-edge tech. Specializing in interactive design & futuristic web solutions.",
  email: "hello@alexcarter.dev",
  social: [
    { platform: "Github", url: "https://github.com/yourusername" },
    { platform: "LinkedIn", url: "https://linkedin.com/in/yourusername" },
    { platform: "Twitter", url: "https://twitter.com/yourusername" },
    { platform: "Email", url: "mailto:hello@alexcarter.dev" },
  ],
  skills: [
    { name: "React", level: 90, icon: "⚛️" },
    { name: "Three.js", level: 85, icon: "🖥️" },
    { name: "WebGL", level: 80, icon: "🎮" },
    { name: "Node.js", level: 75, icon: "🔌" },
    { name: "UI/UX", level: 88, icon: "🎨" },
    { name: "GraphQL", level: 70, icon: "🔗" },
    { name: "Docker", level: 65, icon: "🐳" },
    { name: "Motion Design", level: 82, icon: "🌀" },
    { name: "TypeScript", level: 85, icon: "📘" },
  ],
  projects: [
    {
      title: "NEON DASH",
      description:
        "A futuristic dashboard with real-time 3D data visualization.",
      tags: ["React", "Three.js", "WebGL"],
      link: "#",
      github: "#",
      image: "/project1.jpg",
    },
    {
      title: "CYBER ORBIT",
      description: "Interactive particle system with AI-generated visuals.",
      tags: ["WebGL", "GSAP", "TensorFlow.js"],
      link: "#",
      github: "#",
      image: "/project2.jpg",
    },
    {
      title: "VOXEL SPACE",
      description: "A 3D voxel editor for creative coding experiments.",
      tags: ["Three.js", "Rust", "WASM"],
      link: "#",
      github: "#",
      image: "/project3.jpg",
    },
  ],
  about: [
    "I craft digital experiences that push boundaries.",
    "Formerly at CyberDyne Labs & Neon Futures.",
    "Speaker at React Summit & Web3 Conf.",
    "Currently exploring AI-generated art.",
  ],
};

export default function Template6({ data = {} }) {
  const [activeSection, setActiveSection] = useState("home");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const scrollDirection = useScrollDirection();
  const user = useSelector((state) => state.user.user);
  const parsedFieldValues = getParsedSubmissionFieldValues(user, "6");
  const finalData = { ...defaultData, ...parsedFieldValues, ...data };

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "skills", "projects", "about", "contact"];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (
          element &&
          scrollPosition >= element.offsetTop &&
          scrollPosition < element.offsetTop + element.offsetHeight
        ) {
          setActiveSection(section);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 font-mono">
      <Header6
        name={finalData.fullName}
        activeSection={activeSection}
        isMenuOpen={isMenuOpen}
        setIsMenuOpen={setIsMenuOpen}
        scrollDirection={scrollDirection}
      />

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-20 left-0 w-full bg-gray-900 z-40 border-b border-gray-800"
          >
            <div className="max-w-6xl mx-auto px-6 py-4 flex flex-col space-y-4">
              {["home", "skills", "projects", "about", "contact"].map(
                (item) => (
                  <a
                    key={item}
                    href={`#${item}`}
                    className={`text-lg ${
                      activeSection === item
                        ? "text-cyan-400"
                        : "text-gray-400 hover:text-white"
                    }`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.charAt(0).toUpperCase() + item.slice(1)}
                  </a>
                )
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        <Hero6
          name={finalData.fullName}
          title={finalData.title}
          bio={finalData.bio}
        />
        <Skills6 skills={finalData.skills} />
        <Projects6 projects={finalData.projects} />
        <About6 about={finalData.about} />
        <Contact6 social={finalData.social} email={finalData.email} />
      </main>

      <Footer6 social={finalData.social} name={finalData.fullName} />
    </div>
  );
}
