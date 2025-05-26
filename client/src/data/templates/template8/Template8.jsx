import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { getParsedSubmissionFieldValues } from "../../../../utils/parseFieldValues.js";
import Header8 from "./src/components/Header8";
import Hero8 from "./src/components/Hero8";
import About8 from "./src/components/About8";
import Experience8 from "./src/components/Experience8";
import Skills8 from "./src/components/Skills8";
import Projects8 from "./src/components/Projects8";
import Contact8 from "./src/components/Contact8";
import Footer8 from "./src/components/Footer8";
import GlitchBackground8 from "./src/components/GlitchBackground8";
import ParticleRing8 from "./src/components/ParticleRing8";

const defaultData = {
  fullName: "Babu Rao",
  title: "Digital Artisan",
  bio: "I craft immersive digital experiences with code & creativity.",
  email: "alex@example.com",
  location: "San Francisco, CA",
  about:
    "I blend cutting-edge tech with bold design to build unforgettable digital products. My work is where functionality meets avant-garde aesthetics.",
  skills: [
    { name: "React", level: 95 },
    { name: "TypeScript", level: 90 },
    { name: "WebGL", level: 85 },
    { name: "Node.js", level: 88 },
  ],
  projects: [
    {
      title: "Neon Dreams",
      description: "Interactive 3D portfolio with WebGL animations",
      tags: ["Three.js", "GSAP", "React"],
      link: "#",
      github: "#",
    },
    {
      title: "Cyberpunk Dashboard",
      description: "Futuristic analytics UI with real-time data",
      tags: ["Next.js", "D3.js", "Tailwind"],
      link: "#",
      github: "#",
    },
  ],
  experience: [
    {
      role: "Creative Technologist",
      company: "Nexus Labs",
      time: "2022-Present",
      achievements: [
        "Built immersive Web3 experiences with Three.js",
        "Designed motion-rich UIs for Fortune 500 clients",
      ],
    },
  ],
  social: [
    { platform: "github", url: "https://github.com" },
    { platform: "linkedin", url: "https://linkedin.com" },
    { platform: "twitter", url: "https://twitter.com" },
  ],
};

export default function Template8({ data = {} }) {
  const [activeSection, setActiveSection] = useState("home");
  const user = useSelector((state) => state.user.user);
  const parsedFieldValues = getParsedSubmissionFieldValues(user, "8");
  const finalData = { ...defaultData, ...parsedFieldValues, ...data };

  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        "home",
        "about",
        "skills",
        "projects",
        "experience",
        "contact",
      ];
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
    <div className="min-h-screen bg-black text-white overflow-hidden relative">
      {/* Background Particle Ring - Ensure it stays behind content */}
      <div className="absolute inset-0 z-0 ">
        <ParticleRing8 />
      </div>

      {/* Header - Above particles but below main content */}
      <div className="relative z-10">
        <Header8
          name={finalData.fullName}
          activeSection={activeSection}
          social={finalData.social}
        />
      </div>

      {/* Main Content - Above particles */}
      <div className="relative z-10">
        <main>
          <Hero8
            name={finalData.fullName}
            title={finalData.title}
            bio={finalData.bio}
          />
          <About8 about={finalData.about} />
          <Skills8 skills={finalData.skills} />
          <Experience8 experience={finalData.experience} />
          <Projects8 projects={finalData.projects} />
          <Contact8 social={finalData.social} email={finalData.email} />
        </main>

        <Footer8
          social={finalData.social}
          name={finalData.fullName}
          activeSection={activeSection}
        />
      </div>
    </div>
  );
}
