"use client";

import Link from "next/link";
import React, { useEffect, useState } from "react";
import { Moon, Sun, Bell, Search, MoreVertical } from "lucide-react";

const Navbar = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem("theme");
      if (stored === "dark" || stored === "light") {
        setIsDarkMode(stored === "dark");
      } else {
        const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
        setIsDarkMode(prefersDark);
      }
    } catch {
      const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      setIsDarkMode(prefersDark);
    }
  }, []);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
      try {
        localStorage.setItem("theme", "dark");
      } catch {}
    } else {
      document.documentElement.classList.remove("dark");
      try {
        localStorage.setItem("theme", "light");
      } catch {}
    }
  }, [isDarkMode]);

  return (
    <nav className="bg-[#03a9f4] dark:bg-black w-full  text-white sticky top-0 z-20 lg:h-11.5 hidden md:block">
      <div className="mx-auto max-w-5xl flex justify-between items-center px-4 h-10">

         <div >
          <img
            src="https://wassets.hscicdn.com/static/images/logo.png"
            alt="Logo"
            className="  object-cover "
          />
        </div>

         <nav className="text-white w-[800px] flex ml-5 text-[14px] items-center gap-1 ">

           <div className="relative group  lg:w-[110px]">
            <a href="#" className="p-4 hover:bg-[#0398DC] block z-10">Live Scores</a>
            <div className="absolute hidden group-hover:block text-[10px] bg-white text-gray-800 rounded-b-2xl shadow-xl min-w-[200px] top-full left-0 z-10">
              <div className=" overflow-hidden flex">
                <div className="flex flex-col">
                  <a href="#" className="block px-4 py-1 hover:bg-gray-100">Live Score Home</a>
                  <a href="#" className="block px-4 py-1 hover:bg-gray-100">Result</a>
                  <a href="#" className="block px-4 py-1 hover:bg-gray-100">Season View</a>
                  <a href="#" className="block px-4 py-1 hover:bg-gray-100">Desktop Scoreboard</a>
                </div>
                <div>
                  <a href="#" className="block px-4 py-1 hover:bg-gray-100">Schedule</a>
                  <a href="#" className="block px-4 py-1 hover:bg-gray-100">Month View</a>
                  <a href="#" className="block px-4 py-1 hover:bg-gray-100 rounded-b-xl">International Calendar</a>
                </div>
              </div>
            </div>
          </div>

           <div className="relative group">
            <a href="#" className="p-4 hover:bg-[#0398DC] block">Series</a>
            <div className="absolute hidden text-[10px] group-hover:block bg-white text-gray-800 rounded-b-2xl shadow-xl min-w-[200px] top-full left-0 z-10">
              <div className="pt-3 flex">
                <div>
                  <a href="#" className="block px-4 py-1 hover:bg-gray-100">ICC Women's World Cup</a>
                  <a href="#" className="block px-4 py-1 hover:bg-gray-100">Pakistan vs South Africa</a>
                  <a href="#" className="block px-4 py-1 hover:bg-gray-100">Quaid-e-Azam Trophy</a>
                  <a href="#" className="block px-4 py-1 hover:bg-gray-100">Australia vs India</a>
                </div>
                <div>
                  <a href="#" className="block px-4 py-1 hover:bg-gray-100">Bangladesh vs West Indies</a>
                  <a href="#" className="block px-4 py-1 hover:bg-gray-100">Women's Championship</a>
                  <a href="#" className="block px-4 py-1 hover:bg-gray-100 rounded-b-xl">Test Championship 2025–2027</a>
                </div>
              </div>
            </div>
          </div>

           <div className="relative group">
            <a href="#" className="p-4 hover:bg-[#0398DC] block z-20">Teams</a>
            <div className="absolute hidden text-[10px] group-hover:block bg-white text-gray-800 rounded-b-2xl shadow-xl min-w-[200px] top-full left-0 z-10">
              <div className="pt-3 flex justify-between">
                <div>
                  <a href="#" className="block px-4 py-1 hover:bg-gray-100">Australia</a>
                  <a href="#" className="block px-4 py-1 hover:bg-gray-100">Afghanistan</a>
                  <a href="#" className="block px-4 py-1 hover:bg-gray-100">Bangladesh</a>
                  <a href="#" className="block px-4 py-1 hover:bg-gray-100">Canada</a>
                  <a href="#" className="block px-4 py-1 hover:bg-gray-100">England</a>
                  <a href="#" className="block px-4 py-1 hover:bg-gray-100">Ireland</a>
                  <a href="#" className="block px-4 py-1 hover:bg-gray-100">India</a>
                  <a href="#" className="block px-4 py-1 hover:bg-gray-100">Namibia</a>
                  <a href="#" className="block px-4 py-1 hover:bg-gray-100">New Zealand</a>
                  <a href="#" className="block px-4 py-1 hover:bg-gray-100">Nepal</a>
                </div>
                <div>
                  <a href="#" className="block px-4 py-1 hover:bg-gray-100">Pakistan</a>
                  <a href="#" className="block px-4 py-1 hover:bg-gray-100">Netherlands</a>
                  <a href="#" className="block px-4 py-1 hover:bg-gray-100">South Africa</a>
                  <a href="#" className="block px-4 py-1 hover:bg-gray-100">Oman</a>
                  <a href="#" className="block px-4 py-1 hover:bg-gray-100">Sri Lanka</a>
                  <a href="#" className="block px-4 py-1 hover:bg-gray-100">Scotland</a>
                  <a href="#" className="block px-4 py-1 hover:bg-gray-100">West Indies</a>
                  <a href="#" className="block px-4 py-1 hover:bg-gray-100">UAE</a>
                  <a href="#" className="block px-4 py-1 hover:bg-gray-100">Zimbabwe</a>
                  <a href="#" className="block px-4 py-1 hover:bg-gray-100">USA</a>
                </div>
              </div>
            </div>
          </div>

           <div className="relative group">
            <a href="#" className="p-4 hover:bg-[#0398DC] block">News</a>
            <div className="absolute hidden group-hover:block text-[10px] bg-white text-gray-800 rounded-b-2xl shadow-xl min-w-[200px] top-full left-0 z-10">
              <div className="pt-3 flex justify-between">
                <div>
                  <a href="#" className="block px-4 py-1 hover:bg-gray-100">News Home</a>
                  <a href="#" className="block px-4 py-1 hover:bg-gray-100">Future of ODIs</a>
                  <a href="#" className="block px-4 py-1 hover:bg-gray-100">Ball-tampering</a>
                 </div>
                <div>
                  <a href="#" className="block px-4 py-1 hover:bg-gray-100">Racism</a>
                  <a href="#" className="block px-4 py-1 hover:bg-gray-100">Run-out </a>
                  <a href="#" className="block px-4 py-1 hover:bg-gray-100">Corruption</a>
                </div>
              </div>
            </div>
          </div>

           <div className="relative group">
            <a href="#" className="p-4 hover:bg-[#0398DC] block z-20">Features</a>
            <div className="absolute text-[10px] hidden group-hover:block bg-white text-gray-800 rounded-b-2xl shadow-xl min-w-[200px] z-10">
              <div className="pt-3 flex font-sans text-gray-600">
                <div className="flex flex-col">
                  <a href="#" className="block px-4 py-1 hover:bg-gray-100">Features Home</a>
                  <a href="#" className="block px-4 py-1 hover:bg-gray-100">Web Stories</a>
                  <a href="#" className="block px-4 py-1 hover:bg-gray-100">Photo Galleries</a>
                  <a href="#" className="block px-4 py-1 hover:bg-gray-100">The Cricket Monthly</a>
                </div>
                <div>
                  <a href="#" className="block px-4 py-1 hover:bg-gray-100">On This Day</a>
                  <a href="#" className="block px-4 py-1 hover:bg-gray-100">Writers</a>
                  <a href="#" className="block px-4 py-1 hover:bg-gray-100 rounded-b-xl">Cricinfo 30 years</a>
                </div>
              </div>
            </div>
          </div>

           <div className="relative group">
            <a href="#" className="p-4 hover:bg-[#0398DC] block">Videos</a>
            <div className="absolute hidden text-[10px] group-hover:block bg-white text-gray-800 rounded-b-2xl shadow-xl min-w-[200px] top-full left-0 z-10">
              <div className="pt-3 flex">
                <div className="flex flex-col">
                  <a href="#" className="block px-4 py-1 hover:bg-gray-100">Cricinformed</a>
                  <a href="#" className="block px-4 py-1 hover:bg-gray-100">Web Stories</a>
                  <a href="#" className="block px-4 py-1 hover:bg-gray-100">Photo Galleries</a>
                  <a href="#" className="block px-4 py-1 hover:bg-gray-100">The Cricket Monthly</a>
                </div>
                <div>
                  <a href="#" className="block px-4 py-1 hover:bg-gray-100">On This Day</a>
                  <a href="#" className="block px-4 py-1 hover:bg-gray-100">Writers</a>
                  <a href="#" className="block px-4 py-1 hover:bg-gray-100 rounded-b-xl">Cricinfo 30 years</a>
                </div>
              </div>
            </div>
          </div>

           <div className="relative group">
            <a href="#" className="p-4 hover:bg-[#0398DC] block">Stats</a>
            <div className="absolute text-[10px] hidden group-hover:block bg-white text-gray-800 rounded-b-2xl shadow-xl min-w-[200px] top-full left-0 z-10">
              <div className="pt-3 flex justify-between">
                <div>
                  <a href="#" className="block px-4 py-1 hover:bg-gray-100">Stats home</a>
                  <a href="#" className="block px-4 py-1 hover:bg-gray-100">AskCricinfo</a>
                  <a href="#" className="block px-4 py-1 hover:bg-gray-100">Statsguru</a>
                  <a href="#" className="block px-4 py-1 hover:bg-gray-100">SuperStats</a>
                  <a href="#" className="block px-4 py-1 hover:bg-gray-100">2025 records</a>
                </div>
                <div>
                  <a href="#" className="block px-4  hover:bg-gray-100">2024 records</a>
                  <a href="#" className="block px-4  hover:bg-gray-100">All records</a>
                  <a href="#" className="block px-4  hover:bg-gray-100">Players</a>
                  <a href="#" className="block px-4  hover:bg-gray-100">Grounds</a>
                  <a href="#" className="block px-4  hover:bg-gray-100">Rankings</a>
                </div>
              </div>
            </div>
          </div>

           <div className="relative group w-[170px]">
            <a href="#" className="p-4 hover:bg-[#0398DC] shrink-0 block">Women's World Cup</a>
            <div className="absolute hidden text-[10px] group-hover:block bg-white text-gray-800 rounded-b-2xl shadow-xl min-w-[200px] top-full left-0 z-10">
              <div className="pt-3 flex justify-between">
                <div>
                  <a href="#" className="block px-4 py-1 hover:bg-gray-100">Stats home</a>
                  <a href="#" className="block px-4 py-1 hover:bg-gray-100">AskCricinfo</a>
                  <a href="#" className="block px-4 py-1 hover:bg-gray-100">Statsguru</a>
                  <a href="#" className="block px-4 py-1 hover:bg-gray-100">SuperStats</a>
                  <a href="#" className="block px-4 py-1 hover:bg-gray-100">2025 records</a>
                </div>
                <div>
                  <a href="#" className="block px-4 py-1 hover:bg-gray-100">2024 records</a>
                  <a href="#" className="block px-4 py-1 hover:bg-gray-100">All records</a>
                  <a href="#" className="block px-4 py-1 hover:bg-gray-100">Players</a>
                  <a href="#" className="block px-4 py-1 hover:bg-gray-100">Grounds</a>
                  <a href="#" className="block px-4 py-1 hover:bg-gray-100">Rankings</a>
                </div>
              </div>
            </div>
          </div>
        </nav>

         <div className="flex items-center space-x-2">
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="text-white p-2 rounded-full cursor-pointer"
            aria-label="Toggle theme"
          >
            {isDarkMode ? (
              <Sun className="h-6 w-6 text-yellow-400" />
            ) : (
              <Moon className="h-6 w-6 text-gray-200" />
            )}
          </button>
          <Bell className="h-6 w-6 text-white hover:text-gray-300 cursor-pointer" />
          <Search className="h-6 w-6 text-white hover:text-gray-300 cursor-pointer" />
          <MoreVertical className="h-5 w-5 text-white hover:text-gray-300 cursor-pointer" />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
