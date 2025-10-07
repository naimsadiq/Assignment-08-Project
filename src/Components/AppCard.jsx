import React from "react";
import downloadIcon from "../assets/icon-downloads.png";
import ratingIcon from "../assets/icon-ratings.png";

const AppCard = ({ app }) => {
  const { image, downloads, ratingAvg, companyName } = app;
  return (
    <div className="bg-[#FFFFFF] p-4 shadow-lg flex flex-col rounded-[8px] cursor-pointer">
      <img className="rounded-[6px]" src={image} alt="" />
      <div>
        <h3 className="my-4 font-medium text-lg text-[#001931] ">
          Company Name : {companyName}
        </h3>
        <div className="flex justify-between ">
          <span className="font-medium text-[#00D390] bg-[#F1F5E8] flex items-center justify-center gap-1.5 h-4 py-4 px-6">
            <img className="h-4" src={downloadIcon} alt="" />
            {downloads}
          </span>
          <span className="font-medium text-[#FF8811] bg-[#FFF0E1] flex items-center justify-center gap-1.5 h-4 py-4 px-6">
            <img className="h-4" src={ratingIcon} alt="" />
            {ratingAvg}
          </span>
        </div>
      </div>
    </div>
  );
};

export default AppCard;
