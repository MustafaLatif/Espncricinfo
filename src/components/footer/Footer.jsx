"use client";
import React from "react";

const Footer = () => {
  return (
    <footer className="md:bg-black sm:white dark:bg-gray-900 text-white">
      <hr className="  border-gray-500" />

      <div className="mx-auto w-full max-w-screen-xl px-4 py-6 lg:py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          <div className="md:block hidden">
            <h2 className="mb-6 text-sm font-semibold ">Company</h2>
            <ul className="text-gray-500 dark:text-gray-400 font-medium">
              <li className="mb-4">
                <a href="#" className="hover:underline">
                  About
                </a>
              </li>
              <li className="mb-4">
                <a href="#" className="hover:underline">
                  Careers
                </a>
              </li>
              <li className="mb-4">
                <a href="#" className="hover:underline">
                  Brand Center
                </a>
              </li>
              <li className="mb-4">
                <a href="#" className="hover:underline">
                  Blog
                </a>
              </li>
            </ul>
          </div>

          <div className="md:block hidden">
            <h2 className="mb-6 text-sm font-semibold ">Quick Links</h2>
            <ul className="text-gray-500 dark:text-gray-400 font-medium">
              <li className="mb-4">
                <a href="#" className="hover:underline">
                  Discord Server
                </a>
              </li>
              <li className="mb-4">
                <a href="#" className="hover:underline">
                  Twitter
                </a>
              </li>
              <li className="mb-4">
                <a href="#" className="hover:underline">
                  Facebook
                </a>
              </li>
              <li className="mb-4">
                <a href="#" className="hover:underline">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          <div className="md:block hidden">
            <h2 className="mb-6 text-sm font-semibold ">Follow ESPNcricinfo</h2>
            <ul className="text-gray-500 dark:text-gray-400 font-medium">
              <li className="mb-4">
                <a href="#" className="hover:underline">
                  Privacy Policy
                </a>
              </li>
              <li className="mb-4">
                <a href="#" className="hover:underline">
                  Licensing
                </a>
              </li>
              <li className="mb-4">
                <a href="#" className="hover:underline">
                  Terms & Conditions
                </a>
              </li>
            </ul>
          </div>

          <div className="md:block hidden">
            <h2 className="mb-6 text-sm font-semibold ">ESPNcricinfo Apps</h2>
            <ul className="text-gray-500 dark:text-gray-400  font-medium">
              <li className="mb-4">
                <a href="#" className="hover:underline">
                  iOS
                </a>
              </li>
              <li className="mb-4">
                <a href="#" className="hover:underline">
                  Android
                </a>
              </li>
              <li className="mb-4">
                <a href="#" className="hover:underline">
                  Windows
                </a>
              </li>
              <li className="mb-4">
                <a href="#" className="hover:underline">
                  MacOS
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="bg-[#2b2c2d] flex items-center justify-center mb-2">
          <span className="text-sm md:text-gray-500 lg:dark:text-gray-300  sm:text-center cursor-pointer">
            Terms of Use | Privacy Policy | Interest-Based Ads | Feedback
          </span>
          <span className="text-sm bg-[#2b2c2d] lg:text-gray-500 md:w-100 dark:text-gray-300 sm:text-center mr-4">
            © 2025 ESPN Sports Media Ltd. All rights reserved
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
