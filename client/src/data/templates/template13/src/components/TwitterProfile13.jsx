const TwitterProfile13 = ({ displayName, username, bio, stats }) => {
  return (
    <div className="p-4 border-b border-gray-200 dark:border-gray-800">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-xl font-bold">{displayName}</h1>
          <p className="text-gray-500">{username}</p>
        </div>
        <button className="px-4 py-1.5 bg-black text-white dark:bg-white dark:text-black rounded-full font-bold text-sm hover:bg-gray-800 dark:hover:bg-gray-200 transition">
          Follow
        </button>
      </div>

      <p className="my-3">{bio}</p>

      <div className="flex gap-4 text-sm">
        <span>
          <strong>{stats.following}</strong> Following
        </span>
        <span>
          <strong>{stats.followers}</strong> Followers
        </span>
        <span>
          <strong>{stats.tweets}</strong> Tweets
        </span>
      </div>
    </div>
  );
};

export default TwitterProfile13;
