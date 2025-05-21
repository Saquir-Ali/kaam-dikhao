// template13.jsx
import { useState } from "react";
import { useSelector } from "react-redux";
import { getParsedSubmissionFieldValues } from "../../../../utils/parseFieldValues.js";
import TwitterNav13 from "./src/components/TwitterNav13";
import TwitterProfile13 from "./src/components/TwitterProfile13";
import TwitterTweets13 from "./src/components/TwitterTweets13";
import TwitterMedia13 from "./src/components/TwitterMedia13";
import TwitterLikes13 from "./src/components/TwitterLikes13";
import TwitterDMs13 from "./src/components/TwitterDMs13";
import TwitterTrending13 from "./src/components/TwitterTrending13";
import TwitterSkills13 from "./src/components/TwitterSkills13.jsx";

const defaultData = {
  username: "@tech_stan",
  displayName: "Tech Stan 🔥",
  bio: "Full-stack dev | React enthusiast | Code influencer | They ate my UI designs",
  stats: {
    tweets: "1.2K",
    following: "420",
    followers: "6.9K",
  },
  tweets: [
    {
      id: 1,
      content:
        "Just deployed my portfolio and y'all aren't ready for this slay 💅",
      isPinned: true,
      likes: "1.4K",
      retweets: "289",
      comments: "56",
      time: "2h",
      type: "text",
    },
  ],
  skills: [
    { name: "React", level: 95 },
    { name: "TypeScript", level: 90 },
    { name: "Node.js", level: 88 },
    { name: "UI Design", level: 85 },
    { name: "WebGL", level: 78 },
    { name: "Python", level: 75 },
    { name: "Rust", level: 65 },
    { name: "Three.js", level: 70 },
  ],
  projects: [
    {
      id: 1,
      title: "Viral Dashboard",
      description:
        "Analytics tool that tracks meme trends (you ate with the API)",
      tags: ["React", "Node.js"],
      likes: "2.1K",
      ratio: "🔥 5:1 ratio",
      media: "/project1.jpg",
    },
    {
      id: 2,
      title: "Viral Dashboard",
      description:
        "Analytics tool that tracks meme trends (you ate with the API)",
      tags: ["React", "Node.js"],
      likes: "2.1K",
      ratio: "🔥 5:1 ratio",
      media: "/project1.jpg",
    },
  ],
  social: [
    { platform: "github", url: "https://github.com" },
    { platform: "twitter", url: "https://twitter.com" },
  ],
};

export default function Template13({ data = {} }) {
  const [activeSection, setActiveSection] = useState("tweets");
  const user = useSelector((state) => state.user.user);
  const parsedFieldValues = getParsedSubmissionFieldValues(user, "13");
  const finalData = { ...defaultData, ...parsedFieldValues, ...data };

  return (
    <div
      className="min-h-screen bg-white text-gray-900 dark:bg-black dark:text-gray-100 transition-colors"
      style={{ fontFamily: `'Chirp', Arial, sans-serif` }}
    >
      <div className="container mx-auto flex">
        {/* Left Navigation - Fixed */}
        <div className="w-1/5 fixed h-screen border-r border-gray-200 dark:border-gray-800 p-4 hidden md:block">
          <TwitterNav13
            activeSection={activeSection}
            setActiveSection={setActiveSection}
          />
        </div>

        {/* Main Content - Scrollable */}
        <div className="w-full md:w-3/5 md:ml-[20%] border-r border-gray-200 dark:border-gray-800">
          <TwitterProfile13
            displayName={finalData.displayName}
            username={finalData.username}
            bio={finalData.bio}
            stats={finalData.stats}
          />

          {activeSection === "tweets" && (
            <TwitterTweets13 tweets={finalData.tweets} />
          )}
          {activeSection === "skills" && (
            <TwitterSkills13 skills={finalData.skills} />
          )}
          {activeSection === "media" && (
            <TwitterMedia13 projects={finalData.projects} />
          )}
          {activeSection === "likes" && <TwitterLikes13 />}
          {activeSection === "dms" && (
            <TwitterDMs13 social={finalData.social} />
          )}
        </div>

        {/* Right Sidebar - Fixed and Hidden on Mobile */}
        <div className="w-1/5 fixed right-0 h-screen p-4 hidden lg:block overflow-y-auto">
          <div className="sticky top-0">
            <TwitterTrending13 />
          </div>
        </div>
      </div>
    </div>
  );
}
