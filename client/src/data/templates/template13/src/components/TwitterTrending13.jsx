const TwitterTrending13 = () => {
  const trends = [
    { tag: "#TechStan", tweets: "42.1K", category: "Technology" },
    { tag: "#DevWhoAte", tweets: "25.7K", category: "Development" },
    { tag: "#React19", tweets: "18.3K", category: "Programming" },
  ];

  const whoToFollow = [
    { handle: "@react_dev", name: "React News", avatar: "R" },
    { handle: "@web3_stan", name: "Web3 Enthusiast", avatar: "W" },
  ];

  return (
    <div className="space-y-6">
      {/* Trending Section */}
      <div className="bg-gray-100 dark:bg-gray-900 rounded-2xl p-4">
        <h3 className="font-bold text-xl mb-4">What's happening</h3>
        {trends.map((trend, i) => (
          <div
            key={i}
            className="py-3 hover:bg-gray-200 dark:hover:bg-gray-800 rounded-lg px-2 -mx-2 transition-colors"
          >
            <div className="text-sm text-gray-500">
              {trend.category} · Trending
            </div>
            <div className="font-bold">{trend.tag}</div>
            <div className="text-sm text-gray-500">{trend.tweets} posts</div>
          </div>
        ))}
      </div>

      {/* Who to follow */}
      <div className="bg-gray-100 dark:bg-gray-900 rounded-2xl p-4">
        <h3 className="font-bold text-xl mb-4">Who to follow</h3>
        {whoToFollow.map((user, i) => (
          <div key={i} className="flex items-center justify-between py-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white">
                {user.avatar}
              </div>
              <div>
                <div className="font-bold">{user.name}</div>
                <div className="text-gray-500">{user.handle}</div>
              </div>
            </div>
            <button className="px-4 py-1 bg-black text-white dark:bg-white dark:text-black rounded-full text-sm font-bold">
              Follow
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TwitterTrending13;
