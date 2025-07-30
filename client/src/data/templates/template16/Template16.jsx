
import React, { useState } from "react";
import Sidebar16 from "./src/components/Sidebar16";


import MainContent16 from "./src/components/MainContent16";

const userData = {
  name: "Neha Verma",
  role: "Software Developer",
  location: "Bangalore, India",
  email: "neha.verma@devmail.com",
  phone: "+91 8596321470",
  socials: [
    { platform: "GitHub", url: "https://github.com/nehaverma" },
    { platform: "LinkedIn", url: "https://linkedin.com/in/nehav" },
    { platform: "Twitter", url: "https://twitter.com/nehacodes" },
  ],
  about:
    "A passionate developer obsessed with cross-platform apps, UI/UX, and elegant, readable code. Proven in delivering production-grade experiences using Flutter, React, REST APIs, and modern state management. Always learning. Always shipping.",
  skills: [
    {
      icon: "mobile",
      title: "Mobile Apps",
      description: "Professional development of Android/iOS apps using Flutter & best-in-class UI.",
    },
    {
      icon: "web",
      title: "Web Development",
      description: "High-quality, SEO-friendly web apps using React and Next.js.",
    },
    {
      icon: "design",
      title: "UI/UX Design",
      description: "Pixel-perfect layouts powered by Figma, animation tools, and a focus on accessibility.",
    },
    {
      icon: "backend",
      title: "Backend Development",
      description: "Fast, scalable REST APIs with Node.js, integration, and deployment know-how.",
    },
  ],
};

const Template16 = () => (
  <div className="min-h-screen flex bg-gradient-to-br from-gray-950 via-gray-900 to-gray-900 text-gray-200">
    <Sidebar16 user={userData} />
    <MainContent16 user={userData} />
  </div>
);

export default Template16;
