import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

const SecondaryNav = () => {
  return (
    <nav className="flex justify-center items-center   py-2 text-gray-600   text-[10.5px]">
      <div className="flex space-x-3 overflow-auto hide-scrollbar">
        <Link
          href="/Women's World Cup 2025"
          className="font-normal rounded-full border shrink-0 border-gray-200 p-0.5 flex items-center justify-center min-w-[100px]"
        >
          Women's World Cup 2025
          <ChevronRight className="w-3 h-3" />
        </Link>

        <Link
          href="/Women's World Cup schedule"
          className="font-normal rounded-full border shrink-0 border-gray-200 p-0.5 flex items-center justify-center min-w-[100px]"
        >
          Women's World Cup 
          <ChevronRight className="w-3 h-3" />
        </Link>

        <Link
          href="/women's world cup"
          className="font-normal rounded-full border shrink-0 border-gray-200 p-0.5 flex items-center justify-center min-w-[100px]"
        >
          Women's World Cup(2)
          <ChevronRight className="w-3 h-3" />
        </Link>

        <Link
          href="/Pak women's fixtures"
          className="font-normal rounded-full border shrink-0 border-gray-200 p-0.5 flex items-center justify-center min-w-[100px]"
        >
          Pak women's fixtures
          <ChevronRight className="w-3 h-3" />
        </Link>

        <Link
          href="/ICC team rankings"
          className="font-normal rounded-full border shrink-0 border-gray-200 p-0.5 flex items-center justify-center min-w-[100px]"
        >
          ICC team rankings
          <ChevronRight className="w-3 h-3" />
        </Link>

        <Link
          href="/ICC player rankings"
          className="font-normal rounded-full border shrink-0 border-gray-200 p-0.5 flex items-center justify-center min-w-[100px]"
        >
          ICC player rankings
          <ChevronRight className="w-3 h-3" />
        </Link>

        <Link
          href="/Ask Cricinfo"
          className="font-normal rounded-full border shrink-0 border-gray-200 p-0.5 flex items-center justify-center min-w-[100px]"
        >
          Ask Cricinfo
          <ChevronRight className="w-3 h-3" />
        </Link>

        <Link
          href="/2000-2025"
          className="font-normal rounded-full border shrink-0 border-gray-200 p-0.5 flex items-center justify-center min-w-[100px]"
        >
          2000-2025
          <ChevronRight className="w-3 h-3" />
        </Link>
      </div>
    </nav>
  );
};

export default SecondaryNav;
