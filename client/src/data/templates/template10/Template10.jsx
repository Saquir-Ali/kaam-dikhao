import { useState, useEffect } from "react";

import Header10 from "./src/components/Header10";
import Hero10 from "./src/components/Hero10";
import Skills10 from "./src/components/Skills10";
import Projects10 from "./src/components/Projects10";
import About10 from "./src/components/About10";
import Contact10 from "./src/components/Contact10";
import Footer10 from "./src/components/Footer10";

import { useSelector } from "react-redux";
import { getParsedSubmissionFieldValues } from "../../../../utils/parseFieldValues.js";
import normalizeProjects from "../../../../utils/normalizeProjects";
import { IMAGE_SECURE_URI_1, IMAGE_SECURE_URI_2, IMAGE_SECURE_URI_3, USER_PREV_IMG } from "../../../../src/config/constantConfig";

const defaultData = {
  fullName: "Your Name",
  image:USER_PREV_IMG,
  title: "Creative Developer & Designer",
  bio: "Passionate about crafting beautiful web experiences with clean code and unique design aesthetics.",
  email: "you@example.com",
  skills: [
    { name: "Next.js", level: 90 },
    { name: "Tailwind CSS", level: 85 },
    { name: "Three.js", level: 70 },
    { name: "Figma", level: 75 },
  ],
  projects: [
    {
      title: "GradientWave",
      description: "Interactive landing page powered by GSAP and Three.js.",
      tags: ["Next.js", "Three.js", "GSAP"],
      liveURI: "#",
      github: "#",
      image: {
        secure_url: IMAGE_SECURE_URI_1
      }
    },
    {
      title: "CreatorHub",
      description:
        "Marketplace platform for digital creators to showcase and sell.",
      tags: ["React", "Firebase", "Stripe"],
      liveURI: "#",
      github: "#",
      image: {
        secure_url: IMAGE_SECURE_URI_2
      }
    },
    {
      title: "GradientWave",
      description: "Interactive landing page powered by GSAP and Three.js.",
      tags: ["Next.js", "Three.js", "GSAP"],
      liveURI: "#",
      github: "#",
      image: {
        secure_url: IMAGE_SECURE_URI_3
      }
    },
    {
      title: "CreatorHub",
      description:
        "Marketplace platform for digital creators to showcase and sell.",
      tags: ["React", "Firebase", "Stripe"],
      liveURI: "#",
      github: "#",
      image: {
        secure_url: IMAGE_SECURE_URI_1
      }
    },
  ],
  social: [
    { platform: "github", url: "https://github.com/yourhandle" },
    { platform: "linkedin", url: "https://linkedin.com/in/yourhandle" },
    { platform: "email", url: "you@example.com" },
    { platform: "twitter", url: "https://twitter.com/yourhandle" },
  ],
  journey: [
    {
      year: "2020",
      title: "Started Web Dev",
      description: "Built my first portfolio using plain HTML, CSS, and JS.",
    },
    {
      year: "2021",
      title: "Learned React",
      description: "Fell in love with components and started freelancing.",
    },
    {
      year: "2022",
      title: "Explored Backend",
      description: "Worked with Node, Firebase, and learned auth & APIs.",
    },
    {
      year: "2023",
      title: "UI/UX + 3D",
      description: "Shifted focus to animations, storytelling, and 3D scenes.",
    },
  ],
};

export default function Template10({ data = {} }) {
  const [activeSection, setActiveSection] = useState("home");
  const user = useSelector((state) => state.user.user);
  const parsedFieldValues = getParsedSubmissionFieldValues(user, "10");
  const finalData = { ...defaultData, ...parsedFieldValues, ...data };
  const normalizedProjects = normalizeProjects(finalData.projects);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "about", "skills", "projects", "contact"];
      const scrollY = window.scrollY + 100;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (
          el &&
          scrollY >= el.offsetTop &&
          scrollY < el.offsetTop + el.offsetHeight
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
    <div className="bg-black text-white font-sans">
      <div className="top-0 left-0 w-full z-50 bg-black/30 backdrop-blur-md border-b border-white/10">
        <div className="w-[85%] max-w-5xl mx-auto px-4 py-2">
          <Header10
            name={finalData.fullName}
            activeSection={activeSection}
            social={finalData.social}
          />
        </div>
      </div>

      <main className="relative z-10 w-[85%] max-w-5xl mx-auto space-y-32 pt-4 pb-4">
        <Hero10
          name={finalData.fullName}
          title={finalData.title}
          bio={finalData.bio}
          image={finalData.image}
        />
        <About10 aboutPoints={finalData.journey} />
        <Skills10 skills={finalData.skills} />
        <Projects10 projects={normalizedProjects} />
        <Contact10 social={finalData.social} email={finalData.email} />
      </main>

      <div className="flex justify-center py-6 mt-16">
        <div className="w-[85%] max-w-5xl">
          <Footer10 social={finalData.social} name={finalData.fullName} />
        </div>
      </div>
    </div>
  );
}
