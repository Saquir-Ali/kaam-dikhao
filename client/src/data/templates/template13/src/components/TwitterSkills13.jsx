const TwitterSkills13 = ({ skills = [] }) => {
  // Skill hype phrases to match Twitter-stan vibe
  const hypePhrases = [
    "ATE WITH NO CRUMBS LEFT!",
    "TYPED TO PERFECTION",
    "BACKEND SLAYAGE",
    "DESIGNER TEARS",
    "3D IMMERSIVE KING",
    "CODE GOD MODE",
    "STAN-WORTHY SKILLS",
    "RATIO'D ALL COMPETITION",
  ];

  // Emoji map for different skills
  const skillEmojis = {
    React: "⚛️",
    JavaScript: "📜",
    TypeScript: "📘",
    "Node.js": "🟢",
    "UI Design": "🎨",
    WebGL: "👁️",
    Python: "🐍",
    Rust: "🦀",
    "Three.js": "✨",
    GraphQL: "🕸️",
  };

  return (
    <div className="p-4">
      {/* Header with ratio badge */}
      <div className="flex items-center gap-2 mb-6">
        <h2 className="text-xl font-bold">💻 Tech Stack</h2>
        <span className="text-xs bg-pink-100 dark:bg-pink-900 text-pink-600 dark:text-pink-300 px-2 py-1 rounded-full">
          RATIO: {skills.length}.0
        </span>
      </div>

      {/* Skills list with progress bars */}
      {skills.map((skill, index) => (
        <div key={skill.name} className="mb-5 group">
          <div className="flex justify-between items-center mb-1">
            <span className="font-bold">
              {skillEmojis[skill.name] || "💻"} {skill.name}
            </span>
            <span className="text-xs text-gray-500 dark:text-gray-400">
              {hypePhrases[index % hypePhrases.length]}
            </span>
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-800 rounded-full h-2">
            <div
              className="bg-blue-500 h-2 rounded-full group-hover:bg-pink-500 transition-all"
              style={{ width: `${skill.level}%` }}
            ></div>
          </div>
          <div className="text-right text-xs text-gray-500 mt-1">
            {skill.level}% MASTERY • {Math.floor(skill.level / 10)}/10 STARS
          </div>
        </div>
      ))}

      {/* Currently learning section */}
      <div className="mt-8 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl">
        <p className="font-bold mb-2">🚀 CURRENTLY LEVELING UP:</p>
        <div className="flex flex-wrap gap-2">
          {skills
            .filter((skill) => skill.level < 80)
            .map((skill) => (
              <span
                key={`learning-${skill.name}`}
                className="px-3 py-1 bg-white dark:bg-gray-800 rounded-full text-sm border border-blue-200 dark:border-blue-800 flex items-center gap-1"
              >
                {skillEmojis[skill.name] || "✨"} {skill.name}
              </span>
            ))}
        </div>
      </div>

      {/* Viral tweet-style footer */}
      <div className="mt-6 text-center text-xs text-gray-500">
        This tech stack is constantly evolving • {new Date().getFullYear()} • No
        crumb left behind
      </div>
    </div>
  );
};

export default TwitterSkills13;
