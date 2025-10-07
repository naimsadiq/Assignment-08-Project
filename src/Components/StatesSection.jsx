import React from "react";

const StatesSection = () => {
  return (
    <div className="bg-linear-to-r from-[#632EE3] to-[#9F62F2] md:p-20 px-3 py-10 text-center">
      <h1 className="text-2xl md:text-5xl font-bold text-[#ffffff] ">
        Trusted by Millions, Built for You
      </h1>
      <div className="flex flex-col md:flex-row md:justify-evenly gap-6 mt-10">
        <div className="flex flex-col border-b border-gray-300 py-4 md:border-0 ">
          <span className="text-[#ffffff] ">Total Downloads</span>
          <span className="text-6xl font-extrabold text-[#ffffff] my-4">
            29.6M
          </span>
          <span className="text-[#ffffff] ">21% more than last month</span>
        </div>

        <div className="flex flex-col border-b border-gray-300 py-4 md:border-0">
          <span className="text-[#ffffff] ">Total Reviews</span>
          <span className="text-6xl font-extrabold text-[#ffffff] my-4 ">
            29.6M
          </span>
          <span className="text-[#ffffff] ">46% more than last month</span>
        </div>

        <div className="flex flex-col border-b border-gray-300 py-4 md:border-0">
          <span className="text-[#ffffff] ">Active Apps</span>
          <span className="text-6xl font-extrabold text-[#ffffff] my-4">
            29.6M
          </span>
          <span className="text-[#ffffff] ">31 more will Launch</span>
        </div>
      </div>
    </div>
  );
};

export default StatesSection;
