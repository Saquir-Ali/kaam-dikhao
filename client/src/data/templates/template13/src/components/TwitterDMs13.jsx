const TwitterDMs13 = ({ social }) => {
  return (
    <div className="p-4" style={{ minHeight: "60vh" }}>
      <h2 className="text-xl font-bold mb-4">💌 DM for Collabs</h2>

      <div className="space-y-4">
        {social.map((account) => (
          <a
            key={account.platform}
            href={account.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 p-3 hover:bg-gray-100 dark:hover:bg-gray-900 rounded-lg transition-colors"
          >
            <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white">
              {account.platform.charAt(0).toUpperCase()}
            </div>
            <div>
              <div className="font-bold">{account.platform}</div>
              <div className="text-sm text-gray-500">
                @{account.platform.toLowerCase()}_stan
              </div>
            </div>
          </a>
        ))}
      </div>

      <div className="mt-6">
        <h3 className="font-bold mb-3">Send me a DM</h3>
        <textarea
          placeholder="Type your message..."
          className="w-full p-3 border border-gray-300 dark:border-gray-700 rounded-lg bg-transparent"
          rows="4"
        ></textarea>
        <button className="mt-2 px-4 py-2 bg-blue-500 text-white rounded-full font-bold hover:bg-blue-600 transition">
          Send
        </button>
      </div>
    </div>
  );
};

export default TwitterDMs13;
