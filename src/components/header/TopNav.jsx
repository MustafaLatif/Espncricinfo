import React from "react";
import Link from "next/link";

const TopNav = () => {
  return (
    <nav className="w-full bg-[#0398dc] flex    ">
      <div className=" flex justify-start lg:ml-61  space-x-4 overflow-auto hide-scrollbar sm:min-w-full:">
        <div className="flex space-x-8 tracking-wide ">
          <Link
            href="/matches"
            className="hover:text-gray-300  font-normal  text-white text-[11px] "
          >
            <strong>Matches(14)</strong>
          </Link>
          <Link
            href="/pak vs sa"
            className="  font-light  text-white text-[11px]"
          >
            <strong>PAK vs SA</strong>
          </Link>

          <Link
            href="/afg vs ban"
            className=" font-light  text-white text-[11px]"
          >
            <strong> AFG vs BAN (1)</strong>
          </Link>
          <Link
            href="/ind vs wi"
            className="  font-light  text-white text-[11px]"
          >
            <strong> IND v WI (2)</strong>
          </Link>
          <Link
            href="/kabul pl"
            className="  font-light  text-white text-[11px]"
          >
            <strong> Kabul PL (2) </strong>
          </Link>
          <Link
            href="/qea tropy"
            className=" font-light  text-white text-[11px]"
          >
            <strong>QEA Trophy (5) </strong>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default TopNav;
