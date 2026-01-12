"use client";
import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

const QuickLinks = () => {
  const MostQuickLinks = [
    "T20 Timeout",
    "Match Day",
    "Game day ",
    "ICC Rankings",
  ];

  return (
    <div className="bg-white p-4 rounded-md shadow-md relative lg:flex justify-end ml-6 lg:w-70 mr-2 hidden">
      <div className="w-85">
        <h2 className="text-[#0398dc] text-sm border-b font-bold mb-2">Quick Links</h2>
 
        <div className="space-y-6">
          {MostQuickLinks.map((item, index) => (
            <div
              key={index}
              className="flex items-center cursor-pointer hover:bg-gray-100 p-1 rounded-lg h-[9px]"
            >
              <ChevronRight className="w-5 h-5 text-blue-500" />
              <Link
                href={`#link${index}`}
                className="text-[11px] font-light text-black"
              >
                {item}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default QuickLinks;
