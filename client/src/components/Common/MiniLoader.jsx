import React from "react";

const MiniLoader = () => {
  return (
    <div className="flex flex-col items-center justify-center py-10 space-y-3">
      <div className="w-8 h-8 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin"></div>
      <p className="text-sm text-gray-300 animate-pulse">Please wait...</p>
    </div>
  );
};

export default MiniLoader;
