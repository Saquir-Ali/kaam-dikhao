import { useState, useEffect } from "react";
import ParticleBackground from "./src/components/Particlebackground";
import GlowEffect from "./src/components/GlowEffect";
import Header4 from "./src/components/Header4";
import Hero4 from "./src/components/Hero4";
import Projects4 from "./src/components/Projects4";
import Experience4 from "./src/components/Experience4";
import Contact4 from "./src/components/Contact4";
import Footer4 from "./src/components/Footer4";
import Skills4 from "./src/components/Skills4";
import { useSelector } from "react-redux";
import { getParsedSubmissionFieldValues } from "../../../../utils/parseFieldValues.js";
import normalizeProjects from "../../../../utils/normalizeProjects";
import { IMAGE_SECURE_URI_1, IMAGE_SECURE_URI_2, IMAGE_SECURE_URI_3 } from "../../../../src/config/constantConfig";

const defaultData = {
  fullName: "Alex Carter",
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
  projects: [
    {
      title: "NeonBoard",
      description:
        "Interactive dashboard with real-time data visualization and custom widgets",
      tags: ["React", "D3.js", "WebSockets"],
      liveURI: "#",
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
      liveURI: "#",
      github: "#",
      image: {
        secure_url: IMAGE_SECURE_URI_2
      }
    },
    {
      title: "CodeHologram",
      description: "3D code visualization tool for educational purposes",
      tags: ["Three.js", "React", "WebGL"],
      liveURI: "#",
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
  ]
};

export default function Template4({ data = {} }) {
  const [activeSection, setActiveSection] = useState("home");
  const user = useSelector((state) => state.user.user);
  const parsedFieldValues = getParsedSubmissionFieldValues(user, "4");
  const finalData = { ...defaultData, ...parsedFieldValues, ...data };
  const normalizedProjects = normalizeProjects(finalData.projects);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "skills", "projects", "experience", "contact"];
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
    <div className="min-h-screen bg-gray-950 text-gray-100">
      <ParticleBackground />
      <GlowEffect />

      <Header4 name={finalData.fullName} activeSection={activeSection} />

      <main className="relative z-10">
        <Hero4
          name={finalData.fullName}
          title={finalData.title}
          bio={finalData.bio}
        />
        <Skills4 skills={finalData.skills} />
        <Projects4 projects={normalizedProjects} />
        <Experience4 experience={finalData.experience} />
        <Contact4 social={finalData.social} email={finalData.email} />
      </main>

      <Footer4 social={finalData.social} />
    </div>
  );
}
