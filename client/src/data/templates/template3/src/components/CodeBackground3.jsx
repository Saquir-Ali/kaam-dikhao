import { useEffect, useState } from "react";

const codeSnippets = [
  `function greet() {\n  return "Hello, World!";\n}`,
  `const App = () => {\n  return <h1>Welcome</h1>;\n}`,
  `class Developer {\n  constructor(name) {\n    this.name = name;\n  }\n}`,
  `const apiCall = async () => {\n  const res = await fetch(url);\n  return res.json();\n}`,
  `const [state, setState] = useState(initialState);`,
  `router.get('/api', (req, res) => {\n  res.json({ success: true });\n});`,
];

const CodeBackground3 = () => {
  const [currentSnippet, setCurrentSnippet] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSnippet((prev) => (prev + 1) % codeSnippets.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="mt-10 md:mt-0 fixed inset-0 overflow-hidden pointer-events-none z-0">
      <div className="absolute inset-0 bg-black/90"></div>
      <div className="absolute inset-0 flex items-center justify-center opacity-5">
        <pre className="font-mono text-2xl md:text-4xl whitespace-pre text-white">
          <code>{codeSnippets[currentSnippet]}</code>
        </pre>
      </div>
    </div>
  );
};

export default CodeBackground3;
