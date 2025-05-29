import { useState, useEffect } from "react";

import Header7 from "./src/components/Header7";
import Hero7 from "./src/components/Hero7";
import Skills7 from "./src/components/Skills7";
import Projects7 from "./src/components/Projects7";
import WhatICanDo7 from "./src/components/WhatICanDo7";
import Contact7 from "./src/components/Contact7";
import Footer7 from "./src/components/Footer7";

import { useSelector } from "react-redux";
import { getParsedSubmissionFieldValues } from "../../../../utils/parseFieldValues.js";
import normalizeProjects from "../../../../utils/normalizeProjects";
import { IMAGE_SECURE_URI_1, IMAGE_SECURE_URI_2, IMAGE_SECURE_URI_3, USER_PREV_IMG } from "../../../../src/config/constantConfig";

const defaultData = {
  fullName: "Alex Carter",
  image : USER_PREV_IMG,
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
  experience: [],
  social: [
    { platform: "github", url: "https://github.com/yourusername" },
    { platform: "linkedin", url: "https://linkedin.com/in/yourusername" },
    { platform: "email", url: "you@example.com" },
    { platform: "twitter", url: "https://twitter.com/yourusername" },
  ],
  interests: [
    {
      icon: "code",
      title: "Frontend Development",
      description: "Building UIs using React and Tailwind CSS.",
    },
    {
      icon: "layers",
      title: "Backend & APIs",
      description: "Building secure APIs with Node.js and MongoDB.",
    },
    {
      icon: "users",
      title: "Team Collaboration",
      description: "Using Git and agile workflows in teams.",
    },
  ],
};

export default function Template7({ data = {} }) {
  const [activeSection, setActiveSection] = useState("home");
  const user = useSelector((state) => state.user.user);
  const parsedFieldValues = getParsedSubmissionFieldValues(user, "7");
  const finalData = { ...defaultData, ...parsedFieldValues, ...data };
  const normalizedProjects = normalizeProjects(finalData.projects);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "skills", "projects", "whatican", "contact"];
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
    <div className="min-h-screen bg-white text-gray-900">
      <Header7
        name={finalData.fullName}
        activeSection={activeSection}
        social={finalData.social}
      />
      <main className="relative z-10">
        <Hero7
          name={finalData.fullName}
          title={finalData.title}
          bio={finalData.bio}
          image={finalData.image}
        />
        <Skills7 skills={finalData.skills} />
        <Projects7 projects={normalizedProjects} />
        <WhatICanDo7 capabilities={finalData.interests} />
        <Contact7 social={finalData.social} email={finalData.email} />
      </main>
      <Footer7 social={finalData.social} name={finalData.fullName} />
    </div>
  );
}
