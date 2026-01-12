"use client";
import Link from "next/link";
import React from "react";

const PhotosData = [
  {
    id: 1,
    image:
      "https://img1.hscicdn.com/image/upload/f_auto,t_ds_wide_w_320/lsci/db/PICTURES/CMS/335600/335673.6.jpg",
  },
  {
    id: 2,
    image:
      "https://img1.hscicdn.com/image/upload/f_auto,t_ds_wide_w_480/lsci/db/PICTURES/CMS/407800/407867.6.jpg",
  },
  {
    id: 3,
    image:
      " https://img1.hscicdn.com/image/upload/f_auto,t_ds_square_w_240/lsci/db/PICTURES/CMS/407800/407865.jpg",
  },
  {
    id: 4,
    image:
      "https://img1.hscicdn.com/image/upload/f_auto,t_ds_wide_w_320/lsci/db/PICTURES/CMS/407200/407233.6.jpg",
  },
  {
    id: 5,
    image:
      "https://img1.hscicdn.com/image/upload/f_auto,t_ds_wide_w_320/lsci/db/PICTURES/CMS/372300/372328.6.jpg",
  },
];

const PicData = () => {
  return (
    <div className="lg:flex justify-center items-center lg:bg-[#1d1e1f] md: bg-white p-6 max-w-full hidden min-w-150 shadow-md h-82 ">
      <div className="w-full flex flex-row max-w-4xl">
         
 
        

 
        <div className="grid grid-cols-3 gap-2 overflow-auto ">
          <div className="space-y-4 col-span-1">
            {PhotosData.slice(0, 2).map((item) => (
              <div
                key={item.id}
                className="w-66 h-30 bg-cover object-cover rounded-lg"
                style={{ backgroundImage: `url(${item.image})` }}
              ></div>
            ))}
          </div>

          <div
            className=" col-span-1 w-full h-65 bg-cover object-cover rounded-lg "
            style={{ backgroundImage: `url(${PhotosData[2].image})` }}
          ></div>

          <div className="space-y-4 col-span-1">
            {PhotosData.slice(3, 5).map((item) => (
              <div
                key={item.id}
                className="w-50 h-30 object-cover bg-cover rounded-lg "
                style={{ backgroundImage: `url(${item.image})` }}
              ></div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PicData;
