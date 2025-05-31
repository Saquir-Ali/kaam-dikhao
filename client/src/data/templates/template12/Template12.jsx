import { useState } from "react";
import { useSelector } from "react-redux";
import { getParsedSubmissionFieldValues } from "../../../../utils/parseFieldValues.js";
import TerminalHeader12 from "./src/components/TerminalHeader12";
import TerminalAbout12 from "./src/components/TerminalAbout12";
import TerminalSkills12 from "./src/components/TerminalSkills12";
import TerminalProjects12 from "./src/components/TerminalProjects12";
import TerminalExperience12 from "./src/components/TerminalExperience12";
import TerminalContact12 from "./src/components/TerminalContact12";
import TerminalFooter12 from "./src/components/TerminalFooter12";

const defaultData = {
  fullName: "visitor",
  title: "portfolio-terminal",
  prompt: "$",
  about: [
    "Senior Software Engineer specializing in low-level systems",
    "5+ years experience in kernel development",
    "Open source contributor to GNU/Linux projects",
  ],
  skills: [
    { name: "C", level: "■■■■■□□□□□" },
    { name: "Rust", level: "■■■■■■□□□□" },
    { name: "Linux", level: "■■■■■■■□□□" },
  ],
  projects: [
    {
      title: "kernmon",
      description: "Linux kernel monitoring tool",
      tags: ["C", "eBPF", "Perf"],
      status: "ACTIVE",
    },
  ],
  experience: [
    {
      role: "Kernel Developer",
      company: "Red Hat",
      time: "2021-Present",
      achievements: ["Contributed to ext4 filesystem", "Maintained device drivers"],
    },
  ],
  social: [
    { platform: "github", url: "https://github.com/neo" },
    { platform: "linkedin", url: "https://linkedin.com/in/neo" },
    { platform: "email", url: "neo@aiwave.dev" },
  ],
};

export default function Template12({ data = {} }) {
  const [command, setCommand] = useState("help");
  const user = useSelector((state) => state.user.user);
  const parsedFieldValues = getParsedSubmissionFieldValues(user, "12");
  const finalData = { ...defaultData, ...parsedFieldValues, ...data };

  const renderSection = () => {
    switch (command) {
      case "about":
        return <TerminalAbout12 data={finalData} />;
      case "skills":
        return <TerminalSkills12 data={finalData} />;
      case "projects":
        return <TerminalProjects12 data={finalData} />;
      case "experience":
        return <TerminalExperience12 data={finalData} />;
      case "contact":
        return <TerminalContact12 data={finalData.social} />;
      default:
        return (
          <div className="text-green-400">
            <p>Available commands:</p>
            <ul className="ml-4 list-disc">
              <li>about</li>
              <li>skills</li>
              <li>projects</li>
              <li>experience</li>
              <li>contact</li>
            </ul>
          </div>
        );
    }
  };

  return (
    <div
      className="min-h-screen bg-black text-green-400 font-mono p-4"
      style={{ fontSize: "1.1rem" }}
    >
      <TerminalHeader12
        user={finalData.fullName}
        host={finalData.title}
        command={command}
        setCommand={setCommand}
      />

      <div className="mt-4">{renderSection()}</div>

      <TerminalFooter12 prompt={finalData.prompt} />
    </div>
  );
}
