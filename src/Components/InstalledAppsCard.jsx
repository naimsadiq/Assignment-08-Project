import React from "react";
import downloadIcon from "../assets/icon-downloads.png";
import ratingIcon from "../assets/icon-ratings.png";
import { Bounce, toast } from "react-toastify";
const InstalledAppsCard = ({ app, installedApp, setInstalledApp }) => {
  const { image, downloadsSTR, ratingAvg, title, size } = app;
  const handleUninstall = (id) => {
    const updatedAppsData = installedApp.filter((a) => a.id !== id);
    localStorage.setItem("installationApp", JSON.stringify(updatedAppsData));
    setInstalledApp(updatedAppsData);

    toast("🦄 Uninstalled App!", {
      position: "top-right",
      autoClose: 3000,
      pauseOnHover: true,
      draggable: true,
      theme: "light",
      transition: Bounce,
    });
  };
  return (
    <div>
      <div className="bg-[#FFFFFF] p-4 flex justify-between items-center rounded-[5px]">
        <div>
          <div className="flex gap-4">
            <div className="w-20">
              <img className="rounded-[6px]" src={image} alt="" />
            </div>
            <div>
              <h3>{title}</h3>
              <div className="w-full mt-4 items-center gap-4 hidden md:flex">
                <span className="font-medium text-[#00D390] flex items-center justify-center gap-1.5 h-4 ">
                  <img className="h-4" src={downloadIcon} alt="" />
                  {downloadsSTR}
                </span>
                <span className="font-medium text-[#FF8811] flex items-center justify-center gap-1.5 h-4">
                  <img className="h-4" src={ratingIcon} alt="" />
                  {ratingAvg}
                </span>
                <p className="text-[#627382]">{size} MB</p>
              </div>
            </div>
          </div>

          <div className="w-full mt-4 items-center gap-4 md:hidden flex">
            <span className="font-medium text-[#00D390] flex items-center justify-center gap-1.5 h-4 ">
              <img className="h-4" src={downloadIcon} alt="" />
              {downloadsSTR}
            </span>
            <span className="font-medium text-[#FF8811] flex items-center justify-center gap-1.5 h-4">
              <img className="h-4" src={ratingIcon} alt="" />
              {ratingAvg}
            </span>
            <p className="text-[#627382]">{size} MB</p>
          </div>
        </div>
        <div>
          <button
            onClick={() => handleUninstall(app.id)}
            className="text-[#FFFFFF] bg-[#00D390] md:px-7 px-3 py-2 rounded-[6px] cursor-pointer "
          >
            Uninstall
          </button>
        </div>
      </div>
    </div>
  );
};

export default InstalledAppsCard;
