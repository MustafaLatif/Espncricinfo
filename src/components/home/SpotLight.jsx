"use client";
import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

const Spotlight = () => {
  const spotlightItems = [
    "SIR JIMMY   SUPPORT FOR GRASSROOTS AT HOME OF CRICKET".toUpperCase(),
    "Chennai Super Kings (CSK) - A Legacy of Glory, Grit & Comebacks".toUpperCase(),
    "DP WORLD AND CHRIS GAYLE DELIVER KITS   GIRLS CRICKET CLUB".toUpperCase(),
    "DP WORLD BRINGS BEYOND BOUNDARIES INITIATIVE TO THE USA".toUpperCase(),
   ];

  return (
    <div className="bg-white p-2 rounded-md shadow-md relative   lg:w-170 mx-auto ">
      <h2 className="text-[#0398dc] text-sm font-bold  border-b  mb-2">Spotlight</h2>
 
      <div className="space-y-2">
        {spotlightItems.map((item, index) => (
          <div
            key={index}
            className="flex items-center space-x-3 cursor-pointer hover:bg-gray-100 rounded-lg transition-all duration-300"
          >
            <ChevronRight className="w-5 h-5 text-blue-500" />
            <Link
              href={`#link${index}`}
              className="text-[11px] font-light text-black  "
            >
              {item}
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Spotlight;
