import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { getParsedSubmissionFieldValues } from "../../../../utils/parseFieldValues.js";

import Header14 from "./src/components/Header14";
import Hero14 from "./src/components/Hero14";
import Skills14 from "./src/components/Skills14";
import Projects14 from "./src/components/Projects14";
import Contact14 from "./src/components/Contact14";
import Footer14 from "./src/components/Footer14";
import BackgroundParticles14 from "./src/components/BackgroundParticles14";
import Experience14 from "./src/components/Experience14"; // New component
import normalizeProjects from "../../../../utils/normalizeProjects";
import { IMAGE_SECURE_URI_1, IMAGE_SECURE_URI_2, IMAGE_SECURE_URI_3 } from "../../../../src/config/constantConfig";

const defaultData = {
  fullName: "Vishal Dangi",
  title: "Competitive Programmer",
  bio: "Contributor @ SSoC'24, GSSoC'24 & Hacktoberfest",
  resumeLink: "/resume.pdf",
  email: "aditya@example.dev",
  skills: [
    { name: "C++", level: 95 },
    { name: "DSA", level: 92 },
    { name: "React", level: 80 },
    { name: "Node.js", level: 75 },
    { name: "MongoDB", level: 70 },
  ],
  projects: [
    {
      title: "AlgoMaster",
      description:
        "A web app to visualize algorithms in real-time with custom input and animation speed.",
      tags: ["React", "DSA", "Framer Motion"],
      image: "/algomaster.png",
      liveURI: "#",
      github: "#",
      image: {
        secure_url: IMAGE_SECURE_URI_1
      }
    },
    {
      title: "Contest Tracker",
      description:
        "Track upcoming programming contests across multiple platforms in one place.",
      tags: ["React", "API", "Tailwind"],
      image: "/contest.png",
      liveURI: "#",
      github: "#",
      image: {
        secure_url: IMAGE_SECURE_URI_2
      }
    },
    {
      title: "AlgoMaster",
      description:
        "A web app to visualize algorithms in real-time with custom input and animation speed.",
      tags: ["React", "DSA", "Framer Motion"],
      image: "/algomaster.png",
      liveURI: "#",
      github: "#",
      image: {
        secure_url: IMAGE_SECURE_URI_3
      }
    },
  ],
  experience: [
    {
      role: "Open Source Contributor",
      company: "GSSoC'24",
      duration: "2024 - Present",
      description:
        "Contributed to multiple open-source projects during the program.",
    },
    {
      role: "Technical Mentor",
      company: "Hackathon",
      duration: "2023",
      description: "Mentored participants in building full-stack applications.",
    },
  ],
  social: [
    { platform: "github", url: "https://github.com/adityajhaa" },
    { platform: "linkedin", url: "https://linkedin.com/in/adityajhaa" },
    { platform: "x", url: "https://x.com/adityajhaa" },
    { platform: "devpost", url: "https://devpost.com/aditya" },
    { platform: "email", url: "aditya@example.dev" },
  ],
};
export default function Template14({ data = {} }) {
  const user = useSelector((state) => state.user.user);
  const parsedFieldValues = getParsedSubmissionFieldValues(user, "14");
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


  return (
    <div className="text-white font-poppins">
      {/* Fixed background particles */}
      <BackgroundParticles14 />

      {/* Content container with proper z-index */}
      <div className="relative z-10">
        <Header14 />

        {/* Hero section (full viewport height) */}
        <div className="h-screen">
          <Hero14
            name={finalData.fullName}
            title={finalData.title}
            bio={finalData.bio}
            social={finalData.social}
            resumeUrl={finalData.resume?.secure_url || resumeBlobUrl}
          />
        </div>

        {/* Other sections with dark background */}
        <div>
          <Skills14 skills={finalData.skills} />
          <Experience14 experience={finalData.experience} />
          <Projects14 projects={normalizedProjects} />
          <Contact14 email={finalData.email} social={finalData.social} />
          <Footer14 name={finalData.fullName} />
        </div>
      </div>
    </div>
  );
}
