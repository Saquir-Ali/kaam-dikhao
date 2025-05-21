const TwitterTweets13 = ({ tweets }) => {
  return (
    <div>
      {tweets.map((tweet) => (
        <div
          key={tweet.id}
          className="p-4 border-b border-gray-200 dark:border-gray-800"
        >
          {tweet.isPinned && (
            <div className="text-xs text-gray-500 mb-1 flex items-center gap-1">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2L4 12l8 10 8-10z" />
              </svg>
              Pinned Tweet
            </div>
          )}

          <p className="mb-3">{tweet.content}</p>

          {tweet.type === "code" && (
            <pre className="bg-gray-100 dark:bg-gray-900 p-3 rounded-md overflow-x-auto text-sm my-2">
              {tweet.codeSnippet}
            </pre>
          )}

          <div className="flex justify-between text-gray-500 text-sm mt-3">
            <span>{tweet.comments} comments</span>
            <span>{tweet.retweets} retweets</span>
            <span className="text-pink-500 font-bold">{tweet.likes} likes</span>
            <span>{tweet.time}</span>
          </div>
        </div>
      ))}

      {/* Sample code tweet */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-800">
        <p className="mb-3">
          When they said my state management was messy so I dropped this clean
          Redux implementation 👇
        </p>

        <pre className="bg-gray-100 dark:bg-gray-900 p-3 rounded-md overflow-x-auto text-sm my-2">
          {`// Slayed this reducer
  const rootReducer = (state, action) => {
    switch (action.type) {
      case 'ATE_WITH_NO_CRUMBS':
        return { ...state, slay: true };
      default:
        return state;
    }
  };`}
        </pre>

        <div className="flex justify-between text-gray-500 text-sm mt-3">
          <span>86 comments</span>
          <span>420 retweets</span>
          <span className="text-pink-500 font-bold">2.1K likes</span>
          <span>4h</span>
        </div>
      </div>
      <div className="p-4 border-b border-gray-200 dark:border-gray-800">
        <p className="mb-3">
          They called my API calls sloppy, so I served this clean Axios setup 😎
        </p>

        <pre className="bg-gray-100 dark:bg-gray-900 p-3 rounded-md overflow-x-auto text-sm my-2">
          {`// Nailed this API fetch
import axios from 'axios';

const fetchData = async () => {
  try {
    const response = await axios.get('/api/v1/data');
    return response.data;
  } catch (error) {
    console.error('No errors here!', error);
    return null;
  }
};`}
        </pre>

        <div className="flex justify-between text-gray-500 text-sm mt-3">
          <span>92 comments</span>
          <span>510 retweets</span>
          <span className="text-pink-500 font-bold">3.4K likes</span>
          <span>2h</span>
        </div>
      </div>
    </div>
  );
};

export default TwitterTweets13;
