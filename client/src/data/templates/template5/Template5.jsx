import { useState, useEffect } from "react";
import Header5 from "./src/components/Header5";
import Hero5 from "./src/components/Hero5";
import Projects5 from "./src/components/Projects5";
import Expertise5 from "./src/components/Expertise5";
import Education5 from "./src/components/Education5";
import Contact5 from "./src/components/Contact5";
import Footer5 from "./src/components/Footer5";
import Interests5 from "./src/components/Interests5";
import { useSelector } from "react-redux";
import { getParsedSubmissionFieldValues } from "../../../../utils/parseFieldValues.js";
import ColorfulBackground from "./src/components/ColorfulBackground";
import normalizeProjects from "../../../../utils/normalizeProjects";
import {
  IMAGE_SECURE_URI_1,
  IMAGE_SECURE_URI_2,
  IMAGE_SECURE_URI_3,
} from "../../../../src/config/constantConfig";

const defaultData = {
  fullName: "Elon Musk",
  title: "Creative Developer",
  bio: "Designing digital experiences that are beautiful, intuitive, and memorable. Passionate about blending aesthetics with functionality.",
  email: "alex@example.com",
  expertise: [
    {
      name: "Frontend Development",
      description:
        "Building responsive, interactive UIs with modern frameworks",
      icon: "💻",
    },
    {
      name: "UI/UX Design",
      description: "Creating user-centered designs with attention to detail",
      icon: "🎨",
    },
    {
      name: "Creative Coding",
      description: "Exploring the artistic side of programming through visuals",
      icon: "✨",
    },
  ],
  projects: [
    {
      title: "Neon Dreams",
      description: "Interactive art installation with generative visuals",
      tags: ["Three.js", "GLSL", "React"],
      liveURI: "#",
      github: "#",
      image: {
        secure_url: IMAGE_SECURE_URI_1,
      },
    },
    {
      title: "Moodify",
      description: "Music visualizer that reacts to your emotions",
      tags: ["WebAudio API", "Machine Learning", "CSS"],
      liveURI: "#",
      github: "#",
      image: {
        secure_url: IMAGE_SECURE_URI_2,
      },
    },
    {
      title: "Wanderlust",
      description: "Travel journal app with beautiful map integrations",
      tags: ["React", "Mapbox", "Node.js"],
      liveURI: "#",
      github: "#",
      image: {
        secure_url: IMAGE_SECURE_URI_3,
      },
    },
  ],
  education: [
    {
      institution: "Design & Tech Institute",
      degree: "Advanced Diploma in Digital Creation",
      period: "2020-2023",
      highlights: [
        "Specialized in Interactive Media",
        "Graduated with distinction",
        "Lead designer for student showcase",
      ],
    },
    {
      institution: "Online Courses",
      degree: "Various certifications",
      period: "Ongoing",
      highlights: [
        "Advanced CSS and Sass",
        "Creative Coding with p5.js",
        "UX Design Fundamentals",
      ],
    },
  ],
  interests: [
    {
      title: "Photography",
      description: "Capturing moments with my vintage film cameras",
      icon: "📷",
    },
    {
      title: "Music Production",
      description: "Creating ambient electronic music in my home studio",
      icon: "🎵",
    },
    {
      title: "Urban Sketching",
      description: "Documenting city life through quick drawings",
      icon: "✏️",
    },
  ],
  social: [
    {
      platform: "github",
      url: "https://github.com/yourusername",
      label: "GitHub",
    },
    {
      platform: "dribbble",
      url: "https://dribbble.com/yourusername",
      label: "Dribbble",
    },
    {
      platform: "instagram",
      url: "https://instagram.com/yourusername",
      label: "Instagram",
    },
    { platform: "email", url: "you@example.com", label: "Email" },
  ],
};

export default function Template5({ data = {} }) {
  const [activeSection, setActiveSection] = useState("home");
  const user = useSelector((state) => state.user.user);
  const parsedFieldValues = getParsedSubmissionFieldValues(user, "5");
  const finalData = { ...defaultData, ...parsedFieldValues, ...data };
  const normalizedProjects = normalizeProjects(finalData.projects);
  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        "home",
        "expertise",
        "projects",
        "education",
        "interests",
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
    <div className="min-h-screen text-gray-800 relative">
      <ColorfulBackground />
      <Header5
        name={finalData.fullName}
        activeSection={activeSection}
        social={finalData.social}
      />
      <main className="relative z-10">
        <Hero5
          name={finalData.fullName}
          title={finalData.title}
          bio={finalData.bio}
        />
        <Expertise5 expertise={finalData.expertise} />
        <Projects5 projects={normalizedProjects} />
        <Education5 education={finalData.education} />
        <Interests5 interests={finalData.interests} />
        <Contact5 social={finalData.social} email={finalData.email} />
      </main>
      <Footer5 social={finalData.social} name={finalData.fullName} />
    </div>
  );
}
