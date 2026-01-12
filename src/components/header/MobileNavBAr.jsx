import React from "react";
import { Home, Trophy, Video, Newspaper, Volleyball } from "lucide-react";

const MobileNavBar = () => {
  return (
    <div className="flex bg-white items-center justify-between p-4  fixed bottom-0 w-full z-50 lg:hidden">
      <div className="flex  justify-between items-center space-x-4 w-full">
        <button className="text-white p-2 cursor-pointer">
          <Home className="h-6 w-6 text-black hover:text-gray-300" />
        </button>

        <button className="text-white p-2 cursor-pointer">
          <Trophy className="h-6 w-6 text-black hover:text-gray-300" />
        </button>

        <button className="text-white p-2 cursor-pointer">
          <Video className="h-6 w-6 text-black hover:text-gray-300" />
        </button>

        <button className="text-white p-2 cursor-pointer">
          <Newspaper className="h-6 w-6 text-black hover:text-gray-300" />
        </button>

        <button className="text-white p-2 cursor-pointer">
          <Volleyball className="h-6 w-6 text-black hover:text-gray-300" />
        </button>
      </div>
    </div>
  );
};

export default MobileNavBar;
