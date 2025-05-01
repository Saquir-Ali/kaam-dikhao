// File: client/src/data/templates/template2/src/layouts/Template2.jsx

import React from "react";
import T2_Header from "./src/components/T2_Header";
import T2_Hero from "./src/components/T2_Hero";
import T2_Skills from "./src/components/T2_Skills";
import T2_Projects from "./src/components/T2_Projects";
import T2_Experience from "./src/components/T2_Experience";
import T2_Footer from "./src/components/T2_Footer";

// Using the same default data structure as template1
const defaultData = {
  fullName: "Your Name",
  title: "Your Professional Title",
  bio: "A brief and engaging bio highlighting your passion and expertise.",
  email: "your.email@example.com",
  skills: [
    { name: "React"},
    { name: "TypeScript"},
    { name: "Node.js"},
    { name: "GraphQL"},
    { name: "NextJS"},
    { name: "Kubernetes"},
    { name: "Rust"},
    { name: "Three.js"},
  ],
  projects: [
    {
      title: "Project Phoenix",
      description: "Innovative web application.",
      link: "#",
    },
    {
      title: "Data Visualizer",
      description: "React-based data tool.",
      link: "#",
    },
    {
      title: "E-commerce Platform",
      description: "Full-stack online store.",
      link: "#",
    },
  ],
  experience: [
    {
      role: "Senior Developer",
      company: "Innovate Inc.",
      time: "2022-Present",
    },
    { role: "Web Developer", company: "Startup Hub", time: "2020-2022" },
  ],
  social: [
    { platform: "github", url: "https://github.com/yourusername" },
    { platform: "linkedin", url: "https://linkedin.com/in/yourusername" },
    { platform: "email", url: "your.email@example.com" },
  { platform: "twitter", url: "https://twitter.com/username" },
  ],
};

export default function Template2({ data = {} }) {
  // Merge provided data with defaults for template2
  const finalData = { ...defaultData, ...data };

  return (
    <div className="template2-wrapper font-sans">
      {" "}
      {/* Add a base font if desired */}
      <T2_Header name={finalData.fullName} social={finalData.social} />
      <T2_Hero
        name={finalData.fullName}
        title={finalData.title}
        bio={finalData.bio}
      />
      {/* Alternating background colors for sections */}
      <T2_Skills skills={finalData.skills} />
      <T2_Projects projects={finalData.projects} />
      <T2_Experience experience={finalData.experience} />
      <T2_Footer social={finalData.social} name={finalData.fullName} />
    </div>
  );
}
