import { useState, useEffect } from "react";
import CodeBackground3 from "./src/components/CodeBackground3";
import Header3 from "./src/components/Header3";
import Hero3 from "./src/components/Hero3";
import Skills3 from "./src/components/Skills3";
import Projects3 from "./src/components/Projects3";
import Experience3 from "./src/components/Experience3";
import Footer3 from "./src/components/Footer3";
import normalizeProjects from "../../../../utils/normalizeProjects";
import { IMAGE_SECURE_URI_1, IMAGE_SECURE_URI_2 } from "../../../../src/config/constantConfig";
const defaultData = {
  fullName: "Dev Singh",
  title: "Full Stack Developer",
  bio: "Building scalable web applications with modern technologies. Passionate about clean code and intuitive UX.",
  email: "dev@gmail.com",
  skills: [
    { name: "React", level: 90 },
    { name: "Node.js", level: 85 },
    { name: "TypeScript", level: 80 },
    { name: "GraphQL", level: 75 },
    { name: "AWS", level: 70 },
    { name: "Docker", level: 65 },
  ],
  projects: [
    {
      title: "CodeCollab",
      description: "Real-time collaborative code editor with video chat",
      tags: ["React", "Node.js", "WebRTC"],
      liveURI: "#",
      github: "#",
      image: {
        secure_url: IMAGE_SECURE_URI_1
      }
    },
    {
      title: "DevDashboard",
      description: "Personalized developer productivity dashboard",
      tags: ["TypeScript", "Next.js", "Tailwind"],
      liveURI: "#",
      github: "#",
      image: {
        secure_url: IMAGE_SECURE_URI_2
      }
    },
  ],
  experience: [
    {
      role: "Senior Developer",
      company: "TechCorp",
      time: "2021-Present",
      achievements: [
        "Led migration to microservices architecture",
        "Improved API response times by 40%",
      ],
    },
    {
      role: "Frontend Engineer",
      company: "WebSolutions",
      time: "2019-2021",
      achievements: [
        "Implemented design system used by 15+ products",
        "Reduced bundle size by 30%",
      ],
    },
  ],

  social: [
    { platform: "github", url: "https://github.com/yourusername" },
    { platform: "linkedin", url: "https://linkedin.com/in/yourusername" },
    { platform: "email", url: "your.email@example.com" },
    { platform: "twitter", url: "https://twitter.com/yourusername" },
  ]
};

export default function Template3({ data = {} }) {
  const [darkMode, setDarkMode] = useState(false);
  const finalData = { ...defaultData, ...data };
  const normalizedProjects = normalizeProjects(finalData.projects);
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  const [resumeBlobUrl, setResumeBlobUrl] = useState(null);

  useEffect(() => {
    if (finalData.resume instanceof File) {
      const blobUrl = URL.createObjectURL(finalData.resume);
      setResumeBlobUrl(blobUrl);
      return () => URL.revokeObjectURL(blobUrl);
    } else if (typeof finalData.resume === "object" && finalData.resume?.secure_url) {
      setResumeBlobUrl(finalData.resume.secure_url);
    } else if (typeof finalData.resume === "string") {
      setResumeBlobUrl(finalData.resume); // fallback string URL
    } else {
      setResumeBlobUrl(null);
    }
  }, [finalData.resume]);
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-colors duration-300">
      <CodeBackground3 />
      <Header3
        name={finalData.fullName}
        social={finalData.social}
        darkMode={darkMode}
        toggleDarkMode={() => setDarkMode(!darkMode)}
      />
      <main className="relative z-10">
        <Hero3
          name={finalData.fullName}
          title={finalData.title}
          bio={finalData.bio}
        />
        <Skills3 skills={finalData.skills} />
        <Projects3 projects={normalizedProjects} />
        <Experience3 experience={finalData.experience} />
      </main>
      <Footer3 social={finalData.social} email={finalData.email} resumeUrl={finalData.resume?.secure_url || resumeBlobUrl} />
    </div>
  );
}
