const TwitterLikes13 = () => {
  // Liked tweets - could be pulled from API in real implementation
  const likedTweets = [
    {
      id: 1,
      author: "@reactqueen",
      content:
        "Just reduced our bundle size by 60% using this wild Webpack hack 🤯",
      time: "3h",
      likes: "1.2K",
      isCode: true,
      codeSnippet: `// webpack.config.js
  optimization: {
    splitChunks: {
      chunks: 'all',
      maxSize: 244 * 1024 // 😈`,
    },
    {
      id: 2,
      author: "@v8optimizer",
      content:
        "The new React compiler is absolutely eating. No crumbs left in the runtime 👏",
      time: "5h",
      likes: "4.7K",
      isCode: false,
    },
    {
      id: 3,
      author: "@csswizard",
      content:
        "CSS :has() selector is the biggest power-up since Grid. Fight me.",
      time: "1d",
      likes: "892",
      isCode: true,
      codeSnippet: `.card:has(.urgent) {
    border: 2px solid firebrick;
    animation: pulse 0.5s infinite;
  }`,
    },
  ];

  return (
    <div>
      <div className="p-4 border-b border-gray-200 dark:border-gray-800 sticky top-0 bg-white/80 dark:bg-black/80 backdrop-blur-md z-10">
        <h2 className="text-xl font-bold">Liked Posts</h2>
        <p className="text-sm text-gray-500">
          Your stan-worthy dev inspirations
        </p>
      </div>

      {likedTweets.map((tweet) => (
        <div
          key={tweet.id}
          className="p-4 border-b border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-900/50 transition-colors"
        >
          <div className="flex gap-3">
            <div className="font-bold text-pink-500">♥</div>
            <div className="flex-1">
              <div className="flex items-center gap-1 mb-1">
                <span className="font-bold">{tweet.author}</span>
                <span className="text-gray-500 text-sm">· {tweet.time}</span>
              </div>
              <p className="mb-2">{tweet.content}</p>

              {tweet.isCode && (
                <pre className="bg-gray-100 dark:bg-gray-900 p-3 rounded-md overflow-x-auto text-sm my-2">
                  {tweet.codeSnippet}
                </pre>
              )}

              <div className="flex justify-between text-gray-500 text-sm">
                <span className="text-pink-500 font-bold">
                  {tweet.likes} likes
                </span>
                <button className="text-blue-500 hover:text-blue-700 dark:hover:text-blue-400">
                  View thread
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}

      <div className="p-4 text-center text-gray-500 text-sm">
        End of liked posts ·{" "}
        <button className="text-blue-500 hover:underline">Load more</button>
      </div>
    </div>
  );
};

export default TwitterLikes13;
