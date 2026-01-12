import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

const TrendingPlayers = () => {
  return (
    <div className="flex justify-center items-center lg:w-174no  ">
      <div className="bg-white rounded-md shadow-md overflow-auto hide-scrollbar">
        <h2 className="text-black font-bold text-sm text-center border-b">
          Trending Players
        </h2>
 
        <div className="grid grid-cols-1 gap-2 p-2 text-semibold text-[11px] overflow-auto hide-scrollbar">
          <div className="flex space-x-6  min-w-[34rem]">
            <Link
              href="/Women's World Cup 2025"
              className="font-light text-black rounded-full border-1 shrink-0 border-gray-400 p-1 flex items-center justify-center"
            >
              Women's World Cup 2025
              <ChevronRight className="w-4 h-4" />
            </Link>
            <Link
              href="/Women's World Cup schedule"
              className="font-light text-black rounded-full border-1 shrink-0 border-gray-400 p-1 flex items-center justify-center"
            >
              Women's World Cup schedule
              <ChevronRight className="w-4 h-4" />
            </Link>
            <Link
              href="/women's world cup"
              className="font-light text-black rounded-full border-1 shrink-0 border-gray-400 p-1 flex items-center justify-center"
            >
              Women's World Cup(2)
              <ChevronRight className="w-4 h-4" />
            </Link>
            <Link
              href="/Pak women's fixtures"
              className="font-light text-black rounded-full border-1 shrink-0 border-gray-400 p-1 flex items-center justify-center"
            >
              Pak women's fixtures
              <ChevronRight className="w-4 h-4" />
            </Link>
            <Link
              href="/ICC team rankings"
              className="font-light text-black rounded-full border-1 shrink-0 border-gray-400 p-1 flex items-center justify-center"
            >
              ICC rankings
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="flex space-x-6 min-w-[34rem]">
            <Link
              href="/Rohit Sharma"
              className="font-light text-black rounded-full border-1 shrink-0 border-gray-400 p-1 flex items-center justify-center"
            >
              Rohit Sharma
              <ChevronRight className="w-4 h-4" />
            </Link>
            <Link
              href="/Harry Brook"
              className="font-light text-black rounded-full border-1 shrink-0 border-gray-400 p-1 flex items-center justify-center"
            >
              Harry Brook
              <ChevronRight className="w-4 h-4" />
            </Link>
            <Link
              href="/Smit Patel"
              className="font-light text-black rounded-full border-1 shrink-0 border-gray-400 p-1 flex items-center justify-center"
            >
              Smit Patel
              <ChevronRight className="w-4 h-4" />
            </Link>
            <Link
              href="/Uma Chetry"
              className="font-light text-black rounded-full border-1 shrink-0 border-gray-400 p-1 flex items-center justify-center"
            >
              Uma Chetry
              <ChevronRight className="w-4 h-4" />
            </Link>
            <Link
              href="/Sachin Tendululkar"
              className="font-light text-black rounded-full border-1 shrink-0 border-gray-400 p-1 flex items-center justify-center"
            >
              Sachin Tendululkar
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrendingPlayers;
