"use client";
import React from "react";
import { ChevronRight } from "lucide-react";

const MatchCoverage = () => {
  const matchTabs = [
    { title: "NZ vs Eng", subtitle: "2nd Men’s ODI" },
    { title: "Pak vs SA", subtitle: "1st Men’s T20I" },
    { title: "Eng vs SA", subtitle: "1st SF, Guwahati" },
    { title: "Ban vs WI", subtitle: "1st Men’s T20I" },
   ];

  const featured = {
    img: "https://img1.hscicdn.com/image/upload/f_auto,t_ds_wide_w_1200,q_60/lsci/db/PICTURES/CMS/408500/408512.6.jpg",
    title: "Live - Ravindra and Mitchell keep NZ on course for 2-0",
    score: "NZ 112/4 (25.1/50 ov) 175 vs ENG",
    highlights: [
      "Innings - Tickner picks up four",
      "Tickner shelves the turmoil to embrace surprise NZ ",
      "Overton’s window to prove the point of his selection",
     ],
  };

  return (
    <div className="bg-white rounded-md shadow-md flex flex-col overflow-auto min-w-90 lg:w-174 mx-auto h-auto ">
      <div className="p-5 w-full">
        <h1 className="font-bold text-[18px]  text-gray-900">
          Match Coverage
        </h1>

        <div className="flex flex-wrap gap-6 mt-2  border-b">
          {matchTabs.map((m) => (
            <div key={m.title} >
              <a href="#" className="text-[12px] font-bold  text-gray-800">
                {m.title}
              </a>
              <h1 className="text-[10px] text-gray-500 font-light">
                {m.subtitle}
              </h1>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-2 lg:mt-6">
          <div className="relative w-full sm:w-1/2 lg:h-[200px] rounded-lg  hide-scrollbar overflow-auto">
            <img
              src={featured.img}
              alt="Live Match"
              className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
            />
          </div>

          <div className="flex flex-col justify-start sm:w-1/2">
            <h1 className=" text-[20px]   font-bold text-gray-900 leading-snug">
              {featured.title}
            </h1>

            <div className="bg-[#E6F5FF] px-3 py-2 mt-3 rounded-md text-[13px] font-semibold text-gray-800 flex items-center w-fit">
              <span className="inline-block w-2 h-2 bg-red-500 rounded-full mr-2"></span>
              {featured.score}
              <ChevronRight className="ml-2 text-gray-600 w-4 h-4" />
            </div>

            <ul className="ml-1 mt-3 space-y-2 text-[12px] text-gray-700 font-light">
              {featured.highlights.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start text-[12px]  cursor-pointer transition"
                >
                  <ChevronRight className="w-4 h-4 text-blue-500 mt-[2px]" />
                  <span className="ml-2">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MatchCoverage;
