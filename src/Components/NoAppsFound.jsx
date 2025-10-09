import React from "react";
import notFound from "../assets/App-Error.png";

const NoAppsFound = ({ setSearch }) => {
  return (
    <div className="col-span-4 flex flex-col items-center py-20 mx-auto">
      <div className="md:h-[300px] px-7 md:px-0">
        <img className="h-full" src={notFound} alt="" />
      </div>
      <h2 className="md:text-5xl text-2xl font-semibold text-[#001931] my-7 ">
        OPPS!! NO APPS FOUND
      </h2>
      <button
        onClick={() => setSearch("")}
        className="bg-linear-to-r from-[#632EE3] to-[#9F62F2] text-[#FFFFFF] font-semibold py-2 px-7 rounded-[6px] cursor-pointer"
      >
        Show All Apps
      </button>
    </div>
  );
};

export default NoAppsFound;
