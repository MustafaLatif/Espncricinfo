"use client";
import React, { useState } from "react";
import { ChevronRight, ChevronLeft } from "lucide-react";

const data = [
  {
    name: "Result",
    img: "https://flagcdn.com/h80/pk.png",
    img1: "https://flagcdn.com/h80/af.png",
    description: "Pakistan women choose to field",
    score: "378 & 167",
    text: "1st Test .Lahore",
  },
  {
    name: "Live",
    img: "https://flagcdn.com/h80/pk.png",
    img1: "https://flagcdn.com/h80/gb-nir.png",
    description: "Pakistan won by 7 wickets",
    score: "290 & 153",
    text: "1st Test .Lahore",
  },
  {
    name: "Not covered live",
    img: "https://flagcdn.com/h80/za.png",
    img1: "https://flagcdn.com/h80/gs.png",
    description: "Abu Dhabi trial by 100 runs",
    score: "N/A",
    text: "1st Test .Lahore",
  },
  {
    name: "Result",
    img: "https://flagcdn.com/h80/af.png",
    img1: "https://flagcdn.com/h80/dz.png",
    description: "Afghanistan won by 200 runs",
    score: "345 & 112",
    text: "1st Test .Lahore",
  },
  {
    name: "No Result",
    img: "https://flagcdn.com/h80/nz.png",
    img1: "https://flagcdn.com/h80/gb-nir.png",
    description: "No Result yet",
    score: "N/A",
    text: "1st Test .Lahore",
  },
  {
    name: "Live",
    img: "https://flagcdn.com/h80/pk.png",
    img1: "https://flagcdn.com/h80/gb-nir.png",
    description: "Pakistan won by 7 wickets",
    score: "290 & 153",
    text: "1st Test .Lahore",
  },
  {
    name: "Not covered live",
    img: "https://flagcdn.com/h80/za.png",
    img1: "https://flagcdn.com/h80/gs.png",
    description: "Abu Dhabi trial by 100 runs",
    score: "N/A",
    text: "1st Test .Lahore",
  },
  {
    name: "Result",
    img: "https://flagcdn.com/h80/tr.png",
    img1: "https://flagcdn.com/h80/ae.png",
    description: "Turkey won by 4 wickets",
    score: "345 & 120",
    text: "1st Test .Lahore",
  },
  {
    name: "Result",
    img: "https://flagcdn.com/h80/in.png",
    img1: "https://flagcdn.com/h80/wi.png",
    description: "India won by 5 wickets",
    score: "350 & 200",
    text: "2nd Test .Mumbai",
  },
  {
    name: "Draw",
    img: "https://flagcdn.com/h80/au.png",
    img1: "https://flagcdn.com/h80/eng.png",
    description: "Match drawn due to rain",
    score: "N/A",
    text: "3rd Test .Sydney",
  },
  {
    name: "Live",
    img: "https://flagcdn.com/h80/sa.png",
    img1: "https://flagcdn.com/h80/wi.png",
    description: "South Africa leading by 50 runs",
    score: "150 & 100",
    text: "4th Test .Cape Town",
  },
  {
    name: "Result",
    img: "https://flagcdn.com/h80/nz.png",
    img1: "https://flagcdn.com/h80/eng.png",
    description: "New Zealand won by 3 wickets",
    score: "250 & 150",
    text: "2nd Test .Auckland",
  },
];

const CardCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextCards = () => {
    if (currentIndex + 4 < data.length) {
      setCurrentIndex(currentIndex + 4);
    }
  };

  const prevCards = () => {
    if (currentIndex - 4 >= 0) {
      setCurrentIndex(currentIndex - 4);
    }
  };

  const currentCards = data.slice(currentIndex, currentIndex + 4);

  return (
    <div className="relative flex flex-col items-center h-30 p-1 bg-[#0398dc] hide-scrollbar  overflow-auto ">
      <div className="flex gap-2">
        {currentCards.map((card, index) => (
          <div
            key={index}
            className="bg-white p-1 h-23 w-60 rounded-lg shadow-md cursor-pointer"
          >
            <div className="text-[10px] text-gray-600 ">
              <strong>{card.name}</strong>
              <span className="text-gray-600 pl-2">{card.text}</span>
            </div>

            <div className="flex justify-between ">
              <div className="flex items-center text-gray-600">
                <img className="w-5 h-3 mr-2" src={card.img} alt={card.name} />
              </div>

              <div className="flex items-center justify-end">
                <span className="font-semibold text-gray-800 text-[10px]">
                  {card.score}
                </span>
              </div>
            </div>
            <div className="flex justify-between ">
              <div className="flex items-center">
                <img
                  className="w-5 h-3 mr-2 opacity-[0.2] mt-1"
                  src={card.img1}
                  alt={card.name}
                />
              </div>
              <div className="flex items-center justify-end">
                <span className="font-semibold text-gray-800 text-[10px]">
                  {card.score}
                </span>
              </div>
            </div>

            <p className="text-[10px] text-gray-600 ">{card.description}</p>

            <hr className="border border-gray-300 my-1 " />

            <div className="flex justify-between w-40   text-gray-600 ">
              <a href="#" className=" hover:underline text-[10px]">
                Schedule
              </a>
              <a href="#" className=" hover:underline text-[10px]">
                Report
              </a>
              <a href="#" className="hover:underline text-[10px]">
                Table
              </a>
              <a href="#" className="hover:underline text-[10px]">
                Series
              </a>
            </div>

            <div className="text-center mt-2">
              <p className="text-lg font-semibold ">{card.result}</p>
            </div>
          </div>
        ))}
      </div>

      <ChevronLeft
        onClick={prevCards}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 w-8 h-8  bg-white rounded-full text-gray-500 cursor-pointer hover:text-blue-700 disabled:opacity-50 lg:block hidden"
        disabled={currentIndex === 0}
      />

      <ChevronRight
        onClick={nextCards}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 w-8 h-8 bg-white rounded-full   text-gray-500 cursor-pointer hover:text-gray-700 disabled:opacity-50 lg:block hidden"
        disabled={currentIndex + 4 >= data.length}
      />
    </div>
  );
};

export default CardCarousel;
