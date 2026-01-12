"use client";
import React from "react";
import Link from "next/link";

const PlayList = () => {
  const MostPlayList = [
    "https://img1.hscicdn.com/image/upload/f_auto,t_ds_wide_w_320/esci/media/motion/2025/1022/dm_251022_INET_CRIC_FIRST25_KHAWAJA_NONBRANDED_GLOBAL/dm_251022_INET_CRIC_FIRST25_KHAWAJA_NONBRANDED_GLOBAL.jpg",
  ];

  return (
    <div className="bg-white p-4 rounded-md shadow-md relative lg:flex justify-end ml-6 lg:w-70 lg:h-55 hidden ">
      <div className="w-85">
        <h2 className="text-[#0398dc] text-sm font-bold border-b mb-2">Playlist</h2>
 
        <div className="space-y-6">
          {MostPlayList.map((item, index) => (
            <div
              key={index}
              className="flex flex-col  cursor-pointer  p-1 rounded-lg"
            >
              <img
                src={item}
                alt={`Most read image ${index}`}
                className="  object-cover rounded-lg mb-1"
              />
              <span className="text-sm text-black ">2000-2025</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PlayList;
