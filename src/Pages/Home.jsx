import React from "react";
import Banner from "../Components/Banner";
import StatesSection from "../Components/StatesSection";
import { useLoaderData, useNavigate, useNavigation } from "react-router";
import AppCard from "../Components/AppCard";
import { ScaleLoader } from "react-spinners";

const Home = () => {
  const navigation = useNavigation();
  const isLoading = navigation.state === "loading";
  const appsData = useLoaderData();
  const trendingApps = appsData.slice(0, 8);

  const navigate = useNavigate();
  const handleNavigate = () => {
    window.scrollTo(0, 0);
    navigate("/apps");
  };
  return (
    <div>
      {isLoading && (
        <div className="flex justify-center items-center h-screen">
          <ScaleLoader color="#00D390" />
        </div>
      )}
      <Banner></Banner>
      <StatesSection></StatesSection>

      <div className="pt-20 px-4 md:px-0 flex flex-col items-center bg-[#f5f5f5]">
        <h1 className="text-2xl md:text-5xl font-bold text-[#001931] text-center">
          Trending Apps
        </h1>
        <p className="text-sm md:text-lg text-[#627382] mt-4 mb-10 ">
          Explore All Trending Apps on the Market developed by us
        </p>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-6 md:w-10/12 mx-auto">
          {trendingApps.map((app) => (
            <AppCard key={app.id} app={app}></AppCard>
          ))}
        </div>

        <div className="mt-10 mb-15">
          {/* <Link to="/apps">
            <button className="bg-linear-to-r from-[#632EE3] to-[#9F62F2] text-[#FFFFFF] font-semibold py-2 px-7 rounded-[6px] cursor-pointer">
              Show All
            </button>
          </Link> */}

          <button
            onClick={handleNavigate}
            className="bg-linear-to-r from-[#632EE3] to-[#9F62F2] text-[#FFFFFF] font-semibold py-2 px-7 rounded-[6px] cursor-pointer"
          >
            Show All
          </button>
        </div>
      </div>
    </div>
  );
};

export default Home;
