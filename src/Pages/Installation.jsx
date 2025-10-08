import React from "react";
import InstalledAppsCard from "../Components/InstalledAppsCard";

const Installation = () => {
  return (
    <div>
      <div className="pt-20 px-4 md:px-0 flex flex-col items-center bg-[#f5f5f5]">
        <h1 className="text-2xl md:text-5xl font-bold text-[#001931] text-center">
          Your Installed Apps
        </h1>
        <p className="text-sm md:text-lg text-[#627382] mt-4 mb-10 text-center">
          Explore All Trending Apps on the Market developed by us
        </p>
        <div className="flex justify-between items-center md:w-10/12 pb-4">
          <h3 className="text-2xl font-bold text-[#001931]">
            (132) Apps Found
          </h3>
          <fieldset className="fieldset">
            <select defaultValue="Pick a browser" className="select">
              <option disabled={true}>Sort By Size</option>
              <option>Chrome</option>
              <option>FireFox</option>
            </select>
          </fieldset>
        </div>
        <div className="space-x-3.5 md:w-10/12 mx-auto">
          {/* {appsData.map((app) => (
            <AppCard key={app.id} app={app}></AppCard>
          ))} */}
          <InstalledAppsCard></InstalledAppsCard>
        </div>
      </div>
    </div>
  );
};

export default Installation;
