import React from "react";
import Link from "next/link";

const topStories = [
  {
    title: "Cummins ruled out of First Ashes Test due to back injury",
    time: "Updated 3 hrs ago",
    author: "Andrew McGlashan",
    image:
      "https://img1.hscicdn.com/image/upload/f_auto,t_ds_wide_w_160/lsci/db/PICTURES/CMS/403100/403193.6.jpg",
  },
  {
    title: "The truth is, cricket owes Sophie Devine a lot",
    time: "14 hrs ago",
    author: "Valerie Baynes",
    image:
      "https://img1.hscicdn.com/image/upload/f_auto,t_ds_wide_w_160/lsci/db/PICTURES/CMS/408400/408483.6.jpg",
  },
  {
    title: "What does Cummins' absence mean for Australia?",
    time: "2 hrs ago",
    author: "Alex Malcolm",
    image:
      "https://img1.hscicdn.com/image/upload/f_auto,t_ds_wide_w_160/lsci/db/PICTURES/CMS/408400/408465.6.jpg",
  },
  {
    title: "Podcast: The fun of watching Rohit and Kohli bat",
    time: "12 hrs ago",
    author: "ESPNcricinfo staff",
    image:
      "https://img1.hscicdn.com/image/upload/f_auto,t_ds_wide_w_160/lsci/db/PICTURES/CMS/407300/407344.6.jpg",
  },
  {
    title: "Radha nails another direct hit, this time as ODI spinner",
    time: "2 hrs ago",
    author: "Sruthi Ravindranath",
    image:
      "https://img1.hscicdn.com/image/upload/f_auto,t_ds_wide_w_160/lsci/db/PICTURES/CMS/393100/393142.6.jpg",
  },
  {
    title: "All-season allrounder - Devine's ODI career in numbers",
    time: "23 hrs ago",
    author: "Shubham Agarwal",
    image:
      "https://img1.hscicdn.com/image/upload/f_auto,t_ds_wide_w_160/lsci/db/PICTURES/CMS/408300/408374.3.jpg",
  },
  {
    title: "Tanveer drafted into Australia's T20I squad to replace Zampa",
    time: "4 hrs ago",
    author: "ESPNcricinfo staff",
    image:
      "https://img1.hscicdn.com/image/upload/f_auto,t_ds_wide_w_160/lsci/db/PICTURES/CMS/408300/408374.3.jpg",
  },
  {
    title: "Brook brilliance can't mask brittle England batting",
    time: "18 hrs ago",
    author: "Cameron Ponsonby",
    image:
      "https://img1.hscicdn.com/image/upload/f_auto,t_ds_wide_w_160/lsci/db/PICTURES/CMS/408400/408408.6.png",
  },
];

const TopStories = () => {
  return (
    <div className="bg-[#ffffff] p-4  lg:w-174 mx-auto   rounded-md shadow-md">
      <h2 className="text-[18px] font-bold text-gray-900">Top Stories</h2>
      <Link
        href="/see-all"
        className="flex justify-end text-sm  text-[#0398dc] "
      >
        See all
      </Link>
      <div className="overflow-auto">
        <div className="grid grid-cols-2 min-w-150 hide-scrollbar">
          {topStories.reverse().map((story, index) => (
            <div
              key={index}
              className="p-4 border-1 border-gray-300 flex items-center space-x-4"
            >
              <img
                src={story.image}
                alt={story.title}
                className="w-16 h-16 object-cover rounded-lg"
              />
              <div className="flex flex-col">
                <h3 className="text-[12px] font-md text-gray-800">
                  {story.title}
                </h3>
                <p className="text-[12px] text-gray-500">
                  {story.time} - {story.author}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TopStories;
