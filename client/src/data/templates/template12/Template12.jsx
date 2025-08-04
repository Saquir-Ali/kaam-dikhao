import { useState, useEffect, useRef } from "react";
import { useSelector } from "react-redux";
import { getParsedSubmissionFieldValues } from "../../../../utils/parseFieldValues.js";

import TerminalHeader12 from "./src/components/TerminalHeader12";
import TerminalAbout12 from "./src/components/TerminalAbout12";
import TerminalSkills12 from "./src/components/TerminalSkills12";
import TerminalProjects12 from "./src/components/TerminalProjects12";
import TerminalExperience12 from "./src/components/TerminalExperience12";
import TerminalContact12 from "./src/components/TerminalContact12";
import TerminalFooter12 from "./src/components/TerminalFooter12";
import GlitchEffect from "./src/components/GlitchEffect12"; // Make sure path is correct

const defaultData = {
  fullName: "User",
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
    { platform: "github", url: "https://github.com/" },
    { platform: "linkedin", url: "https://linkedin.com/in/" },
    { platform: "email", url: "user@gmail.com" },
  ],
};

const AVAILABLE_COMMANDS = ["about", "skills", "projects", "experience", "contact"];

export default function Template12({ data = {} }) {
  const [command, setCommand] = useState("");
  const [filteredCommands, setFilteredCommands] = useState([]);
  const [inputFocused, setInputFocused] = useState(false);
  const user = useSelector((state) => state.user);
  const parsedFieldValues = user ? getParsedSubmissionFieldValues(user, "12") : {};
  const finalData = { ...defaultData, ...parsedFieldValues, ...data };

  const inputRef = useRef(null);
  const outputRef = useRef(null);

  // Filter suggestions based on input
  useEffect(() => {
    const trimmed = command.trim().toLowerCase();
    if (!trimmed) {
      setFilteredCommands([]);
      return;
    }
    const filtered = AVAILABLE_COMMANDS.filter((cmd) => cmd.startsWith(trimmed));
    setFilteredCommands(filtered);
  }, [command]);

  // Scroll output container to bottom on content change
  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [command]);

  // Render content based on current command
  const renderSection = () => {
    const cmd = command.trim().toLowerCase();
    switch (cmd) {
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
      case "help":
      default:
        return (
          <div>
            <p>Available commands:</p>
            <ul className="ml-6 list-disc">
              {AVAILABLE_COMMANDS.map((cmd) => (
                <li key={cmd} className="whitespace-pre">{cmd}</li>
              ))}
            </ul>
          </div>
        );
    }
  };

  // Set command on suggestion click
  const onSuggestionClick = (cmd) => {
    setCommand(cmd);
    inputRef.current?.focus();
  };

  return (
    <div
      className="relative min-h-screen bg-black font-mono text-green-400 flex flex-col"
      style={{ fontSize: "1.1rem" }}
      aria-label="Portfolio terminal"
      role="main"
    >
      {/* Glitch background for cool vibe */}
      <GlitchEffect />

      {/* Terminal header */}
      <TerminalHeader12
        user={finalData.fullName}
        host={finalData.title}
        command={command}
        setCommand={setCommand}
      />

      {/* Terminal output */}
      <section
        ref={outputRef}
        className="flex-grow rounded-md border border-green-700 p-4 mt-4 bg-transparent overflow-y-auto max-h-[60vh] md:max-h-[70vh] selection:bg-green-900 scrollbar-thin scrollbar-thumb-green-600 scrollbar-track-green-900"
        aria-live="polite"
        tabIndex={0}
      >
        {renderSection()}
      </section>

      {/* Terminal input and suggestions */}
      <footer className="mt-4 max-w-3xl w-full mx-auto relative">
        <TerminalFooter12 prompt={finalData.prompt} />
        <input
          ref={inputRef}
          type="text"
          value={command}
          onChange={(e) => setCommand(e.target.value)}
          onFocus={() => setInputFocused(true)}
          onBlur={() => setTimeout(() => setInputFocused(false), 150)} // delay for clicks on dropdown
          className="w-full rounded-sm border border-green-600 bg-transparent px-3 py-2 text-green-400 placeholder-green-700 focus:border-green-500 focus:outline-none"
          placeholder="Type a command..."
          spellCheck="false"
          autoComplete="off"
          aria-autocomplete="list"
          aria-haspopup="listbox"
          aria-controls="command-suggestions-listbox"
          aria-expanded={inputFocused}
          role="combobox"
          aria-activedescendant={null}
        />
        {inputFocused && filteredCommands.length > 0 && (
          <ul
            id="command-suggestions-listbox"
            className="absolute left-0 right-0 z-20 max-h-48 overflow-auto rounded-b border border-green-700 bg-black"
            role="listbox"
          >
            {filteredCommands.map((cmd) => (
              <li
                key={cmd}
                className="cursor-pointer px-4 py-2 hover:bg-green-900"
                onClick={() => onSuggestionClick(cmd)}
                role="option"
              >
                {cmd}
              </li>
            ))}
          </ul>
        )}
      </footer>
    </div>
  );
}
