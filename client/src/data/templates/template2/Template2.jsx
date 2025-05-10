// File: client/src/data/templates/template2/src/layouts/Template2.jsx
import React from "react";
import T2_Header from "./src/components/T2_Header";
import T2_Hero from "./src/components/T2_Hero";
import T2_Skills from "./src/components/T2_Skills";
import T2_Projects from "./src/components/T2_Projects";
import T2_Experience from "./src/components/T2_Experience";
import T2_Footer from "./src/components/T2_Footer";

const defaultData = {
  fullName: "Alex Johnson",
  title: "Senior Full Stack Developer",
  bio: "Passionate about building scalable web applications with modern technologies. Specializing in React, Node.js, and cloud architecture.",
  email: "alex.johnson@example.com",
  skills: [
    { name: "React" },
    { name: "TypeScript" },
    { name: "Node.js" },
    { name: "GraphQL" },
    { name: "NextJS" },
    { name: "Kubernetes" },
    { name: "Rust" },
    { name: "Three.js" },
  ],
  projects: [
    {
      title: "Project Phoenix",
      description:
        "Innovative web application with real-time collaboration features.",
      link: "#",
    },
    {
      title: "Data Visualizer",
      description:
        "React-based data visualization tool with interactive dashboards.",
      link: "#",
    },
    {
      title: "E-commerce Platform",
      description:
        "Full-stack online store with payment integration and inventory management.",
      link: "#",
    },
  ],
  experience: [
    {
      role: "Senior Developer",
      company: "Innovate Inc.",
      time: "2022-Present",
      description:
        "Leading a team to develop enterprise-grade web applications.",
    },
    {
      role: "Web Developer",
      company: "Startup Hub",
      time: "2020-2022",
      description:
        "Built and maintained multiple client-facing web applications.",
    },
  ],
  social: [
    { platform: "github", url: "https://github.com/yourusername" },
    { platform: "linkedin", url: "https://linkedin.com/in/yourusername" },
    { platform: "email", url: "mailto:alex.johnson@example.com" },
    { platform: "twitter", url: "https://twitter.com/username" },
  ],
};

export default function Template2({ data = {} }) {
  const finalData = { ...defaultData, ...data };

  return (
    <div className="template2-wrapper font-sans bg-white antialiased text-gray-900">
      <T2_Header name={finalData.fullName} social={finalData.social} />

      <main className="overflow-hidden">
        <T2_Hero
          name={finalData.fullName}
          title={finalData.title}
          bio={finalData.bio}
        />

        <div className="space-y-24">
          <T2_Skills skills={finalData.skills} />
          <T2_Projects projects={finalData.projects} />
          <T2_Experience experience={finalData.experience} />
        </div>
      </main>

      <T2_Footer social={finalData.social} name={finalData.fullName} />
    </div>
  );
}
