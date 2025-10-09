import React, { useEffect, useState } from "react";
import InstalledAppsCard from "../Components/InstalledAppsCard";
import { getInstalledApp } from "../Utility/LocalStorage";
import { ScaleLoader } from "react-spinners";
import { Italic } from "lucide-react";
import { useNavigate } from "react-router";

const Installation = () => {
  const [installedApp, setInstalledApp] = useState([]);
  const [sortOrder, setSortOrder] = useState("none");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const sortedApps = (() => {
    if (sortOrder === "asc") {
      return [...installedApp].sort((a, b) => a.downloads - b.downloads);
    } else if (sortOrder === "desc") {
      return [...installedApp].sort((a, b) => b.downloads - a.downloads);
    } else {
      return installedApp;
    }
  })();

  useEffect(() => {
    setIsLoading(true);
    const storedAppData = getInstalledApp();
    setTimeout(() => setIsLoading(false), 500);
    setInstalledApp(storedAppData);
  }, [sortOrder]);

  return (
    <div className="bg-[#f5f5f5]">
      <div className="py-20 px-4 md:px-0 flex flex-col items-center">
        <h1 className="text-2xl md:text-5xl font-bold text-[#001931] text-center">
          Your Installed Apps
        </h1>
        <p className="text-sm md:text-lg text-[#627382] mt-4 mb-10 text-center">
          Explore All Trending Apps on the Market developed by us
        </p>
        <div className="flex justify-between items-center md:w-10/12 w-11/12 mx-auto pb-4">
          <h3 className="md:text-2xl text-lx font-bold text-[#001931]">
            ({sortedApps.length}) Apps Found
          </h3>
          <fieldset className="fieldset">
            <select
              onChange={(e) => setSortOrder(e.target.value)}
              value={sortOrder}
              className="select"
            >
              <option value="none" disabled={true}>
                Sort By Size
              </option>
              <option value="asc">Low - High</option>
              <option value="desc">High - Low</option>
            </select>
          </fieldset>
        </div>

        {/* {sortedApps.length === 0 ? (
          <div className="flex flex-col gap-7 items-center justify-center ">
            <em className="text-2xl text-[#00000040] font-medium">
              No Installed Apps
            </em>
            <button className="text-sm font-bold bg-linear-to-r from-[#632EE3] to-[#9F62F2] px-8 py-1.5 cursor-pointer rounded-[4px] text-white ">
              Explore Trending Apps
            </button>
          </div>
        ) : (
          <div className="space-y-3.5 md:w-10/12 mx-auto">
            {isLoading ? (
              <div className="flex justify-center items-center">
                <ScaleLoader color="#00D390" />
              </div>
            ) : (
              sortedApps.map((app) => (
                <InstalledAppsCard
                  key={app.id}
                  app={app}
                  installedApp={installedApp}
                  setInstalledApp={setInstalledApp}
                ></InstalledAppsCard>
              ))
            )}
          </div>
        )} */}

        {isLoading ? (
          <div className="flex justify-center items-center">
            <ScaleLoader color="#00D390" />
          </div>
        ) : (
          <div className="space-y-3.5 md:w-10/12 mx-auto">
            {sortedApps.length === 0 ? (
              <div className="flex flex-col gap-7 items-center justify-center ">
                <em className="text-2xl text-[#00000040] font-medium">
                  No Installed Apps
                </em>
                <button
                  onClick={() => navigate("/")}
                  className="text-sm font-bold bg-linear-to-r from-[#632EE3] to-[#9F62F2] px-8 py-1.5 cursor-pointer rounded-[4px] text-white "
                >
                  Explore Trending Apps
                </button>
              </div>
            ) : (
              sortedApps.map((app) => (
                <InstalledAppsCard
                  key={app.id}
                  app={app}
                  installedApp={installedApp}
                  setInstalledApp={setInstalledApp}
                ></InstalledAppsCard>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Installation;
