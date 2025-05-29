import { useState, useEffect } from "react";
import NeonParticleBackground from "./src/components/NeonParticleBackground";
import GlitchEffect from "./src/components/GlitchEffect";
import Header15 from "./src/components/Header15";
import Hero15 from "./src/components/Hero15";
import Projects15 from "./src/components/Projects15";
import Experience15 from "./src/components/Experience15";
import Contact15 from "./src/components/Contact15";
import Footer15 from "./src/components/Footer15";
import Skills15 from "./src/components/Skills15";
import Interests15 from "./src/components/Interests15"; // Added
import NeonAvatar from "./src/components/NeonAvatar";
import { useSelector } from "react-redux";
import { getParsedSubmissionFieldValues } from "../../../../utils/parseFieldValues.js";
import normalizeProjects from "../../../../utils/normalizeProjects";
import { IMAGE_SECURE_URI_1, IMAGE_SECURE_URI_2, IMAGE_SECURE_URI_3 } from "../../../../src/config/constantConfig";
const defaultData = {
  fullName: "Astro Flux",
  title: "Senior Software Engineer",
  bio: "Crafting high-performance applications with cutting-edge technologies. Specializing in scalable architectures and immersive user experiences.",
  email: "alex@example.com",
  skills: [
    { name: "React", level: 95 },
    { name: "TypeScript", level: 90 },
    { name: "Node.js", level: 88 },
    { name: "GraphQL", level: 85 },
    { name: "NextJS", level: 80 },
    { name: "Kubernetes", level: 75 },
    { name: "Rust", level: 70 },
    { name: "Three.js", level: 65 },
  ],
  interests: [
    { title: "Gaming", icon: "gamepad" },
    { title: "Sci-Fi Movies", icon: "film" },
    { title: "Music Production", icon: "music" },
  ],
  projects: [
    {
      title: "NeonBoard",
      description:
        "Interactive dashboard with real-time data visualization and custom widgets",
      tags: ["React", "D3.js", "WebSockets"],
      link: "#",
      github: "#",
      image: {
        secure_url: IMAGE_SECURE_URI_1
      }
    },
    {
      title: "QuantumAPI",
      description:
        "High-performance API gateway with built-in analytics and caching",
      tags: ["Node.js", "Redis", "TypeScript"],
      link: "#",
      github: "#",
      image: {
        secure_url: IMAGE_SECURE_URI_2
      }
    },
    {
      title: "CodeHologram",
      description: "3D code visualization tool for educational purposes",
      tags: ["Three.js", "React", "WebGL"],
      link: "#",
      github: "#",
      image: {
        secure_url: IMAGE_SECURE_URI_3
      }
    },
  ],
  experience: [
    {
      role: "Lead Engineer",
      company: "Nexus Technologies",
      time: "2022-Present",
      achievements: [
        "Architected microservices platform serving 2M+ users",
        "Implemented CI/CD pipeline reducing deployment time by 60%",
        "Mentored team of 8 junior developers",
      ],
    },
    {
      role: "Senior Developer",
      company: "Digital Horizon",
      time: "2019-2022",
      achievements: [
        "Led migration from monolith to serverless architecture",
        "Optimized database queries improving response times by 45%",
      ],
    },
  ],
  social: [
    { platform: "github", url: "https://github.com/yourusername" },
    { platform: "linkedin", url: "https://linkedin.com/in/yourusername" },
    { platform: "email", url: "you@example.com" },
    { platform: "twitter", url: "https://twitter.com/yourusername" },
  ],
};

export default function Template15({ data = {} }) {
  const [activeSection, setActiveSection] = useState("home");
  const user = useSelector((state) => state.user.user);
  const parsedFieldValues = getParsedSubmissionFieldValues(user, "15");
  const finalData = { ...defaultData, ...parsedFieldValues, ...data };
  const normalizedProjects = normalizeProjects(finalData.projects);

  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        "home",
        "skills",
        "interests", // Added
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
    <div className="min-h-screen bg-black text-white overflow-hidden font-['Orbitron',_sans-serif]">
      <NeonParticleBackground />
      <GlitchEffect />
      <Header15
        name={finalData.fullName || "Anonymous"}
        activeSection={activeSection}
        social={finalData.social}
      />
      <main className="relative z-10">
        <Hero15
          name={finalData.fullName || "Anonymous"}
          title={finalData.title}
          bio={finalData.bio}
        />
        <Skills15 skills={finalData.skills} />
        <Interests15 interests={finalData.interests} /> {/* Added */}
        <Projects15 projects={normalizedProjects} />
        <Experience15 experience={finalData.experience} />
        <Contact15 social={finalData.social} email={finalData.email} />
        <NeonAvatar name={finalData.fullName || "Anonymous"} />
      </main>
      <Footer15
        social={finalData.social}
        name={finalData.fullName || "Anonymous"}
      />
    </div>
  );
}
