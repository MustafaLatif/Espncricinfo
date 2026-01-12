"use client";
import React, { useState } from "react";
import { ChevronRight } from "lucide-react";

const WritterData = [
  {
    id: 1,
    image:
      "https://img1.hscicdn.com/image/upload/f_auto,t_h_100/lsci/db/PICTURES/CMS/400500/400546.png",
    title: "Photo feature: Net flicks the most ",
    name: "Ekanth",
  },
  {
    id: 2,
    image:
      "https://img1.hscicdn.com/image/upload/f_auto,t_h_100/lsci/db/PICTURES/CMS/314600/314662.png",
    title: "Ask Steven: Who has the most   ",
    name: "Steven Lynch",
  },
  {
    id: 3,
    image:
      "https://img1.hscicdn.com/image/upload/f_auto,t_h_100/lsci/db/PICTURES/CMS/314600/314666.png",
    title: "Who will be the spear to Usman  ",
    name: "Greg Chappell",
  },
  {
    id: 4,
    image:
      "https://img1.hscicdn.com/image/upload/f_auto,t_h_100/lsci/db/PICTURES/CMS/374100/374151.png",
    title: "Feature: India’s T20I Journey",
    name: "Rajesh Kumar",
  },
  {
    id: 5,
    image:
      "https://img1.hscicdn.com/image/upload/f_auto,t_h_100/lsci/db/PICTURES/CMS/314600/314658.png",
    title: "Exploring Cricket’s Growth ",
    name: "Michael Jones",
  },
  {
    id: 6,
    image:
      "https://img1.hscicdn.com/image/upload/f_auto,t_h_100/lsci/db/PICTURES/CMS/73900/73941.1.jpg",
    title: "The Legacy of 2007 World Cup",
    name: "Alice Cooper",
  },
];

const Writter = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextItems = () => {
    if (currentIndex + 3 >= WritterData.length) {
      setCurrentIndex(0);
    } else {
      setCurrentIndex(currentIndex + 3);
    }
  };

  const currentItems = WritterData.slice(currentIndex, currentIndex + 3);

  return (
    <div className="bg-white p-2 lg:w-170 max-w-4xl mx-auto rounded-md shadow-md">
      <h2 className="text-[18px] font-bold text-gray-900 mb-2 border-b">Writers</h2>

      <div className="flex items-center justify-between overflow-x-auto sm:overflow-x-auto lg:overflow-visible hide-scrollbar">
        
        <div className="flex sm:flex-row lg:grid lg:grid-cols-3 sm:gap-2 lg:gap-6 lg:w-full space-x-4 sm:w-full">
          {currentItems.map((item) => (
            <div
              key={item.id}
              className="bg-white p-4 rounded-lg shadow-lg flex-shrink-0 lg:w-47 w-40" 
            >
              <div className="flex-1 text-left pr-4">
                <h2 className="text-sm text-[#0398dc]">{item.name}</h2>
                <p className="text-[12px] text-gray-800">{item.title}</p>
              </div>
              <img
                src={item.image}
                alt={item.name}
                className="w-10 h-12 object-cover rounded-full"
              />
            </div>
          ))}
        </div>

        <ChevronRight
          onClick={nextItems}
          className="w-8 h-8 text-blue-500 cursor-pointer lg:block hidden hover:text-blue-700 ml-4"
          disabled={WritterData.length <= 3}
        />
      </div>
    </div>
  );
};

export default Writter;
