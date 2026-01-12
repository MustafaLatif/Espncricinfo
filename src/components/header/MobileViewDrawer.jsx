"use client";

import React, { useState } from "react";
import { Drawer, IconButton } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import Link from "next/link";
import { Smartphone, Settings } from "lucide-react";

const MobileViewDrawer = () => {
  const [open, setOpen] = useState(false);

  const menuItems = [
    { title: "Live Scores", href: "/" },
    { title: "Teams", href: "/" },
    { title: "News", href: "/" },
    { title: "Features", href: "/" },
    { title: "Videos", href: "/" },
    { title: "Stats", href: "/" },
    { title: "Women's World Cup", href: "/" },
    { title: "Others", href: "/" },
  ];

  return (
    <>
      <header className="fixed top-0 left-0 w-full justify-between z-50 bg-[#03a9f4] text-white flex items-center   py-2 sm:flex md:hidden shadow-md">
        <div className="flex items-center gap-3">
          <IconButton onClick={() => setOpen(true)} className="!p-1 text-white">
            <MenuIcon />
          </IconButton>

          <Link href="/" className="flex items-center gap-1">
            <span className="font-bold text-lg tracking-wide">
              ESPNcricinfo
            </span>
          </Link>
        </div>

        <div className="flex justify-between gap-2">
          <button className="flex items-center justify-center  bg-white text-black rounded-full w-8 h-8 shadow-sm">
            <Settings size={16} strokeWidth={2} />
          </button>

          <button className="flex items-center gap-1 bg-white text-black cursor-pointer mr-1   text-xs px-3 py-1 rounded-full shadow-sm">
            <Smartphone size={14} strokeWidth={2} />
            <span>Get App</span>
          </button>
        </div>
      </header>

      <Drawer
        anchor="left"
        open={open}
        onClose={() => setOpen(false)}
        PaperProps={{
          sx: { width: 270 },
        }}
      >
        <aside className="bg-white h-screen shadow-md overflow-y-auto font-sans text-sm">
          <div className="flex items-center justify-between border-b p-4">
            <h2 className="font-semibold text-gray-700">Menu</h2>
            <IconButton onClick={() => setOpen(false)} size="small">
              <CloseIcon />
            </IconButton>
          </div>

          <div className="p-4">
            <input
              type="text"
              placeholder="Search Players, Teams or Series"
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-[13px] focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          <ul className="px-2 space-y-2">
            {menuItems.map((item) => (
              <li
                key={item.title}
                className="border-b py-2 px-2 hover:bg-gray-50 cursor-pointer flex justify-between items-center rounded"
              >
                <Link href={item.href} className="text-[14px] text-gray-700">
                  {item.title}
                </Link>
                <span className="text-gray-400">⌄</span>
              </li>
            ))}
          </ul>
        </aside>
      </Drawer>

     </>
  );
};

export default MobileViewDrawer;
