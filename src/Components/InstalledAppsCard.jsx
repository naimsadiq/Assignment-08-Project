import React from "react";
import downloadIcon from "../assets/icon-downloads.png";
import ratingIcon from "../assets/icon-ratings.png";
import demoImg from "../assets/demo-app (1).webp";
const InstalledAppsCard = () => {
  return (
    <div className="bg-[#FFFFFF] p-4 flex justify-between items-center">
      <div className="flex gap-4">
        <div className="w-20">
          <img className="rounded-[6px]" src={demoImg} alt="" />
        </div>
        <div>
          <h3>Forest: Focus for Productivity</h3>
          <div className="flex mt-4 items-center gap-4">
            <span className="font-medium text-[#00D390] flex items-center justify-center gap-1.5 h-4 ">
              <img className="h-4" src={downloadIcon} alt="" />
              {/* {downloads} */}9M
            </span>
            <span className="font-medium text-[#FF8811] flex items-center justify-center gap-1.5 h-4">
              <img className="h-4" src={ratingIcon} alt="" />
              {/* {ratingAvg} */}5
            </span>
            <p className="text-[#627382]">258 MB</p>
          </div>
        </div>
      </div>
      <div>
        <button className="text-[#FFFFFF] bg-[#00D390] px-7 py-2 rounded-[6px] ">
          Uninstall
        </button>
      </div>
    </div>
  );
};

export default InstalledAppsCard;
