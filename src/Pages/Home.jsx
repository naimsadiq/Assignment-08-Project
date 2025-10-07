import React from "react";
import Banner from "../Components/Banner";
import StatesSection from "../Components/StatesSection";
import { useLoaderData } from "react-router";
import AppCard from "../Components/AppCard";

const Home = () => {
  const appsData = useLoaderData();
  const trendingApps = appsData.slice(0, 8);
  return (
    <div>
      <Banner></Banner>
      <StatesSection></StatesSection>

      <div className="mt-20">
        <h1 className="text-5xl font-bold text-[#001931] text-center ">
          Trending Apps
        </h1>
        <p className="text-lg text-[#627382] text-center mt-4 mb-10">
          Explore All Trending Apps on the Market developed by us
        </p>
        <div className="grid grid-cols-4 gap-6 md:w-10/12 mx-auto ">
          {trendingApps.map((app) => (
            <AppCard key={app.id} app={app}></AppCard>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
