import React from "react";

const ComingSoonPage = () => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-gray-800 text-white p-8 rounded-md shadow-md w-full max-w-md text-center space-y-4">
        <h1 className="text-3xl font-bold text-cyan-400">Coming Soon</h1>
        <p className="text-lg">
          We're working hard to bring you this section. Stay tuned!
        </p>
        <div className="flex justify-center">
          <svg
            className="animate-spin h-8 w-8 text-cyan-500"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            ></circle>
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
            ></path>
          </svg>
        </div>
      </div>
    </div>
  );
};

export default ComingSoonPage;
