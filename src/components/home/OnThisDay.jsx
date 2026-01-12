"use client";
import React from "react";

const PlayList = () => {
    const MostPlayList = [
        {
            date: "27 Oct",
            description: "Happy Birthday, David Warner",
            img: "https://img1.hscicdn.com/image/upload/f_auto,t_ds_wide_w_320/lsci/db/PICTURES/CMS/314300/314319.6.jpg",
        },
    ];

    return (
        <div className="bg-white p-4 rounded-md shadow-md relative lg:flex justify-end ml-6 lg:w-70 overflow-hidden hidden">
            <div className="w-85">
                <h2 className="text-[#0398dc] border-b text-sm font-bold mb-4">On This Day</h2>
 
                <div className="space-y-6">
                    {MostPlayList.map((item, index) => (
                        <div
                            key={index}
                            className="flex flex-col cursor-pointer hover:bg-gray-100 p-1 rounded-md"
                        >
                            <div className="rounded-lg overflow-hidden">
                                <img
                                    src={item.img}
                                    alt={`Most read image ${index}`}
                                    className="h-32 w-full object-cover"
                                />
                                <div className="bg-black p-2">
                                    <span className="text-[10px] text-gray-400">{item.date}</span>
                                    <p className="text-sm text-white">{item.description}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default PlayList;
