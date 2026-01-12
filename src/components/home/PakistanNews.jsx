"use client";
import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

const PakistanNews = () => {
  const MostReadItems = [
    "Pakistan players cleared",
    "PCB springs surprise ",
    "Sultans  apology to PCB",
  ];

  return (
    <div className="bg-white rounded-md shadow-md flex overflow-auto min-w-60 lg:w-175 mx-auto h-50">
      <div className="relative w-1/2 h-full">
        <img
          src="https://img1.hscicdn.com/image/upload/f_auto,t_ds_wide_w_1200,q_60/lsci/db/PICTURES/CMS/384000/384032.6.jpg"
          alt="Cricket"
          className="absolute inset-0 w-full h-full object-cover rounded-md "
        />
      </div>

      <div className="w-1/2 p-4 flex flex-col justify-center">
        <p className="text-gray-400 text-sm font-bold mb-2">Pakistan News</p>
        <h2>De Kock and Babar in focus as T20 World Cup build-up begins</h2>
        <div className="space-y-3">
          {MostReadItems.map((item, index) => (
            <div
              key={index}
              className="flex items-center cursor-pointer hover:bg-gray-100  rounded-lg transition"
            >
              <ChevronRight className="w-4 h-4 text-blue-500 mr-1" />
              <Link
                href={`#link${index}`}
                className="text-[12px] font-light text-gray-800"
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

export default PakistanNews;
