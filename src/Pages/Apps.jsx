import React, { useEffect, useState } from "react";
import { useLoaderData } from "react-router";
import AppCard from "../Components/AppCard";
import { Search } from "lucide-react";
import NoAppsFound from "../Components/NoAppsFound";
import { ScaleLoader } from "react-spinners";

const Apps = () => {
  const appsData = useLoaderData();
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [searchedApps, setSearchedApps] = useState(appsData);

  const searchValue = search.trim().toLowerCase();
  useEffect(() => {
    setIsLoading(true);

    const searchTimer = setTimeout(() => {
      const searchedApps = searchValue
        ? appsData.filter((app) =>
            app.title.trim().toLowerCase().includes(searchValue)
          )
        : appsData;

      setSearchedApps(searchedApps);
      setIsLoading(false);
    }, 300);

    return () => clearTimeout(searchTimer);
  }, [searchValue, appsData]);

  // console.log(searchedApps);
  return (
    <div className="pb-7 bg-[#f5f5f5]">
      <div className="pt-20 px-4 md:px-0 flex flex-col items-center ">
        <h1 className="text-2xl md:text-5xl font-bold text-[#001931] text-center">
          Our All Applications
        </h1>
        <p className="text-sm md:text-lg text-[#627382] mt-4 mb-10 text-center">
          Explore All Apps on the Market developed by us. We code for Millions
        </p>
        <div className="flex md:flex-row flex-col-reverse gap-5 md:gap-0 justify-between items-center md:w-10/12 pb-4 ">
          <h3 className="text-2xl font-bold text-[#001931]">
            ({searchedApps.length}) Apps Found
          </h3>
          <div className="relative">
            <Search className="absolute top-2 left-2 " />
            <input
              onChange={(e) => setSearch(e.target.value)}
              value={search}
              className="text-[#627382] border-1 border-[#D2D2D2] py-1.5 px-8 rounded-[5px] "
              type="text"
              placeholder="search Apps"
            />
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-6 md:w-10/12 mx-auto">
          {isLoading ? (
            <div className="col-span-4 flex flex-col items-center py-20 mx-auto">
              <ScaleLoader color="#00D390" />
            </div>
          ) : searchedApps.length > 0 ? (
            searchedApps.map((app) => (
              <AppCard key={app.id} app={app}></AppCard>
            ))
          ) : (
            <NoAppsFound setSearch={setSearch}></NoAppsFound>
          )}
        </div>
      </div>
    </div>
  );
};

export default Apps;
