import { useEffect, useRef } from "react";

const TerminalHero12 = ({ username, hostname, prompt, bio }) => {
  const outputRef = useRef(null);

  useEffect(() => {
    const messages = [
      `Welcome to ${username}'s cyber terminal`,
      "Initializing systems...",
      "Loading developer profile...",
      bio,
      "Type 'help' for available commands",
    ];

    let i = 0;
    const interval = setInterval(() => {
      if (i < messages.length) {
        const line = document.createElement("div");
        line.className = "text-cyan-300 mb-1";
        line.textContent = `${i === 0 ? ">" : " "} ${messages[i]}`;
        outputRef.current.appendChild(line);
        outputRef.current.scrollTop = outputRef.current.scrollHeight;
        i++;
      } else {
        clearInterval(interval);
      }
    }, 500);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center px-4"
      style={{ fontFamily: `'JetBrains Mono', monospace` }}
    >
      <div className="max-w-3xl w-full border border-cyan-400/30 bg-black/50 p-6">
        {/* Terminal output */}
        <div
          ref={outputRef}
          className="h-64 overflow-y-auto mb-4 pr-2 scrollbar-thin scrollbar-thumb-cyan-400/30"
        ></div>

        {/* Input line */}
        <div className="flex items-center text-cyan-300">
          <span className="text-yellow-400">
            {username}@{hostname}:~{prompt}
          </span>
          <span className="ml-2 animate-pulse">_</span>
        </div>
      </div>
    </section>
  );
};

export default TerminalHero12;
