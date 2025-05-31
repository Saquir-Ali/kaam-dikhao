import { useState, useEffect } from "react";

import Header9 from "./src/components/Header9";
import Hero9 from "./src/components/Hero9";
import Skills9 from "./src/components/Skills9";
import Projects9 from "./src/components/Projects9";
import Spotlight9 from "./src/components/Spotlight9";
import Stats9 from "./src/components/Stats9";
import Contact9 from "./src/components/Contact9";
import Footer9 from "./src/components/Footer9";

import { useSelector } from "react-redux";
import { getParsedSubmissionFieldValues } from "../../../../utils/parseFieldValues.js";
import normalizeProjects from "../../../../utils/normalizeProjects";
import { IMAGE_SECURE_URI_1, IMAGE_SECURE_URI_2 } from "../../../../src/config/constantConfig";

const defaultData = {
  fullName: "Parth Shah",
  title: "Data Engineer & Developer",
  bio: "I build systems that scale and automate boring stuff. Passionate about data science, backend logic, and creative side projects.",
  email: "parth@example.com",
  skills: [
    { name: "Python", level: 95 },
    { name: "SQL", level: 90 },
    { name: "Pandas", level: 85 },
    { name: "React", level: 80 },
    { name: "Node.js", level: 75 },
    { name: "Docker", level: 70 },
  ],
  projects: [
    {
      title: "AutoScraper",
      description:
        "A smart web scraping tool using ML and XPath optimization techniques.",
      tags: ["Python", "Automation", "ML"],
      liveURI: "#",
      github: "#",
      image: {
        secure_url: IMAGE_SECURE_URI_1
      }
    },
    {
      title: "QueryStats",
      description:
        "MySQL/Postgres optimizer dashboard for slow-query analytics.",
      tags: ["SQL", "React", "Charts"],
      liveURI: "#",
      github: "#",
      image: {
        secure_url: IMAGE_SECURE_URI_2
      }
    },
  ],
  experience: [],
  social: [
    { platform: "github", url: "https://github.com/parth" },
    { platform: "linkedin", url: "https://linkedin.com/in/parthshah" },
    { platform: "email", url: "parth@example.com" },
    { platform: "twitter", url: "https://twitter.com/parthcodes" },
  ],
  stats: [
    { icon: "code", description: "Projects Completed", title: "28+" },
    { icon: "🔥", description: "Open Source Heat", title: "1.2k Stars" },
    { icon: "users", description: "Team Collaborations", title: "12+" },
    { icon: "book-open", description: "Technical Articles", title: "35+" },
    { icon: "activity", description: "Uptime Monitoring", title: "99.98%" },
  ],
  interests: [
    { icon: "music", title: "Lo-fi Lover", description: "I code best with chillhop." },
    { icon: "🔥", title: "Always Shipping", description: "Open-source addict." },
    { icon: "feather", title: "Writer @ Heart", description: "Docs, blogs, zines." },
    { icon: "coffee", title: "Masala Chai", description: "Fixes bugs & bad days." }
  ]
};
export default function Template9({ data = {} }) {
  const [activeSection, setActiveSection] = useState("home");
  const user = useSelector((state) => state.user.user);
  const parsedFieldValues = getParsedSubmissionFieldValues(user, "9");
  const finalData = { ...defaultData, ...parsedFieldValues, ...data };
  const normalizedProjects = normalizeProjects(finalData.projects);

  const [resumeBlobUrl, setResumeBlobUrl] = useState(null);

  useEffect(() => {
    if (finalData.resume instanceof File) {
      const blobUrl = URL.createObjectURL(finalData.resume);
      setResumeBlobUrl(blobUrl);
      return () => URL.revokeObjectURL(blobUrl);
    } else if (
      typeof finalData.resume === "object" &&
      finalData.resume?.secure_url
    ) {
      setResumeBlobUrl(finalData.resume.secure_url);
    } else if (typeof finalData.resume === "string") {
      setResumeBlobUrl(finalData.resume); // fallback string URL
    } else {
      setResumeBlobUrl(null);
    }
  }, [finalData.resume]);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "skills", "projects", "spotlight", "contact"];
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
    <div className="min-h-screen bg-black text-white font-sans">
      <div className="flex justify-center pt-8">
        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl px-6 py-4 shadow-lg w-fit">
          <Header9
            name={finalData.fullName}
            activeSection={activeSection}
            social={finalData.social}
          />
        </div>
      </div>
      <main className="relative z-10">
        <Hero9
          name={finalData.fullName}
          title={finalData.title}
          bio={finalData.bio}
          resumeUrl={finalData.resume?.secure_url || resumeBlobUrl}
        />
        <Stats9 stats={finalData.stats} />
        <Skills9 skills={finalData.skills} />
        <Projects9 projects={normalizedProjects} />
        <Spotlight9 highlights={finalData.interests} />
        <Contact9 social={finalData.social} email={finalData.email} />
      </main>
      <Footer9 social={finalData.social} name={finalData.fullName} />
    </div>
  );
}
