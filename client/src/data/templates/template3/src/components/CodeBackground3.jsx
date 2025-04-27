import { useEffect, useState } from "react";

const codeSnippets = [
  `function greet() {\n  return "Hello, World!";\n}`,
  `const App = () => {\n  return <h1>Welcome</h1>;\n}`,
  `class Developer {\n  constructor(name) {\n    this.name = name;\n  }\n}`,
  `const apiCall = async () => {\n  const res = await fetch(url);\n  return res.json();\n}`,
  `const [state, setState] = useState(initialState);`,
  `router.get('/api', (req, res) => {\n  res.json({ success: true });\n});`,
];

const CodeBackground = () => {
  const [currentSnippet, setCurrentSnippet] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSnippet((prev) => (prev + 1) % codeSnippets.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      <div className="absolute inset-0 bg-gradient-to-b from-gray-50/80 to-white/80 dark:from-gray-900/80 dark:to-gray-900/80"></div>
      <div className="absolute inset-0 flex items-center justify-center opacity-5 dark:opacity-[0.03]">
        <pre className="font-mono text-2xl md:text-4xl whitespace-pre">
          <code>{codeSnippets[currentSnippet]}</code>
        </pre>
      </div>
    </div>
  );
};

export default CodeBackground;
