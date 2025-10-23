import React from "react";

const Loader: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center py-20 h-full w-full">
      <div className="flex space-x-2">
        <div className="w-4 h-4 bg-red-500 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
        <div className="w-4 h-4 bg-yellow-400 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
        <div className="w-4 h-4 bg-blue-500 rounded-full animate-bounce"></div>
      </div>
      <p className="mt-4 text-gray-200 text-lg font-medium tracking-wide animate-pulse">
        Calling Pokémons...
      </p>
    </div>
  );
};

export default Loader;
