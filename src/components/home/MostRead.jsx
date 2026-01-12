'use client'
import React from 'react'
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';  

const MostRead = () => {
  const MostReadItems = [
    "Nepal qualify for 2026 T20 World Cup",
    "Stuart Broad: Australian team since 2010-11'",
    "TNT Sports turn to cycling and rugby   ",
    "Shami:If I can play  Trophy, I can play 50-overs",
    "Rashid becomes No. 1 ranked bowler in ODIs"
  ];

  return (
    <div className="bg-white p-4 rounded-md shadow-md relative lg:flex justify-end lg:w-70 ml-6 h-54 hidden "> 
      <div className="w-85"> 
        <h2 className="text-[#0398dc] border-b text-sm font-bold mb-3">Most Read</h2>
         
        <div className="space-y-6">
          {MostReadItems.map((item, index) => (
            <div key={index} className="flex items-center cursor-pointer hover:bg-gray-100 p-1 rounded-lg h-[9px]">  
              <ChevronRight className="w-5 h-5 text-blue-500" />
              <Link href={`#link${index}`} className="text-[11px] font-light text-black">
                {item}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default MostRead;