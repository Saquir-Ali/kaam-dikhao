const TwitterFooter13 = () => {
  const trends = [
    { tag: "#TechStan", tweets: "42.1K" },
    { tag: "#NoCrumbsLeft", tweets: "38.5K" },
    { tag: "#DevWhoAte", tweets: "25.7K" },
  ];

  return (
    <footer className="bg-gray-50 dark:bg-black border-t border-gray-200 dark:border-gray-800 py-4">
      <div className="max-w-2xl mx-auto px-4">
        <h3 className="font-bold mb-3">Trending in Dev</h3>
        <div className="space-y-3">
          {trends.map((trend, i) => (
            <div
              key={i}
              className="hover:bg-gray-100 dark:hover:bg-gray-900 p-2 rounded-lg transition-colors"
            >
              <div className="font-bold">{trend.tag}</div>
              <div className="text-sm text-gray-500">{trend.tweets} Tweets</div>
            </div>
          ))}
        </div>
        <div className="mt-4 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} Tech Stan Portfolio - No crumbs left
        </div>
      </div>
    </footer>
  );
};

export default TwitterFooter13;
