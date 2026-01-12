import React from "react";

const NumberCrunching = () => {
  return (
    <div className="bg-white p-4 rounded-md shadow-md relative lg:flex justify-end ml-6 lg:w-70 lg:h-55 hidden">
      <div className="w-85">
        <h3 className="font-semibold border-b text-gray-900 mb-2">Number Crunching</h3>
         <div className="bg-blue-200/50 h-[160px] rounded-lg flex flex-col justify-center items-center">
          <h1 className="text-[#03A9F5] text-4xl font-bold">12</h1>
          <p className="p-2 text-sm text-center">
            Alana King became first player to take a 7-for in the Women's World
            Cup
          </p>
        </div>
      </div>
    </div>
  );
};

export default NumberCrunching;
