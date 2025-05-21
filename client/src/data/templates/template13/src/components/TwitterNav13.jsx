const TwitterNav13 = ({ activeSection, setActiveSection }) => {
  const navItems = [
    { id: "tweets", icon: "🏠", label: "Home" },
    { id: "skills", icon: "🛠️", label: "Skills" },
    { id: "media", icon: "🖼️", label: "Projects" },
    { id: "likes", icon: "❤️", label: "Likes" },
    { id: "dms", icon: "💬", label: "Contact" },
  ];

  return (
    <div className="space-y-6">
      <div className="text-2xl font-bold mb-8">𝕡𝕠𝕣𝕥𝕗𝕠𝕝𝕚𝕠</div>

      {navItems.map((item) => (
        <button
          key={item.id}
          onClick={() => setActiveSection(item.id)}
          className={`flex items-center gap-4 p-3 rounded-full transition-colors w-full text-left ${
            activeSection === item.id
              ? "bg-black text-white dark:bg-white dark:text-black font-bold"
              : "hover:bg-gray-200 dark:hover:bg-gray-800"
          }`}
        >
          <span className="text-xl">{item.icon}</span>
          <span>{item.label}</span>
        </button>
      ))}

      <button className="mt-8 px-6 py-3 bg-blue-500 text-white rounded-full font-bold hover:bg-blue-600 transition w-full">
        Post
      </button>
    </div>
  );
};

export default TwitterNav13;
