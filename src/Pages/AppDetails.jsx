import React, { useEffect, useState } from "react";
import downloadIcon from "../assets/icon-downloads.png";
import ratingIcon from "../assets/icon-ratings.png";
import iconReview from "../assets/icon-review.png";
import { useLoaderData, useParams } from "react-router";
import {
  Bar,
  CartesianGrid,
  ComposedChart,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Bounce, toast, ToastContainer } from "react-toastify";
import AppNotFound from "../Components/AppNotFound";
import { setInstalledApp } from "../Utility/LocalStorage";
import { ScaleLoader } from "react-spinners";

const AppDetails = () => {
  const [installation, setInstallation] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  const appsData = useLoaderData();
  const { id } = useParams();
  const appData = appsData.find((app) => app.id === parseInt(id));
  // console.log(appData.id);

  useEffect(() => {
    setIsLoading(true);
    const installedAppsData = JSON.parse(
      localStorage.getItem("installationApp")
    );
    const isInstalled = installedAppsData.some((a) => a.id === appData.id);
    setInstallation(!isInstalled);
    setTimeout(() => setIsLoading(false), 300);
  }, [appData.id]);

  if (!appData) {
    return <AppNotFound></AppNotFound>;
  }
  const handleInstallation = (app) => {
    setInstalledApp(app);
    setInstallation(false);
    toast.success("🦄 Installed App!", {
      position: "top-right",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "light",
      transition: Bounce,
    });
  };

  const {
    image,
    downloadsSTR,
    ratingAvg,
    companyName,
    title,
    size,
    reviews,
    description,
    ratings,
  } = appData;

  if (isLoading) {
    return (
      <div className="flex justify-center items-center pt-30">
        <ScaleLoader color="#00D390" />
      </div>
    );
  }

  return (
    <div className="bg-[#f5f5f5] pb-10">
      <div className="md:max-w-10/12 mx-auto pt-20 px-3 md:px-0">
        <div className=" pb-10 flex justify-between items-center border-b-1 border-[#001931]">
          <div className="flex md:flex-row flex-col gap-10">
            <div className="md:w-[300px] w-20">
              <img
                className="rounded-[6px] w-full object-center"
                src={image}
                alt=""
              />
            </div>
            <div>
              <div className="border-b-1 border-[#001931] pb-8">
                <h3 className="text-3xl font-bold text-[#001931] ">{title}</h3>
                <p className="text-xl text-[#627382] ">
                  Developed by{" "}
                  <span className="font-semibold bg-linear-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent ">
                    {companyName}
                  </span>
                </p>
              </div>
              <div className="mt-5">
                <div className="flex justify-between gap-3 md:gap-9 mb-6">
                  <div className="font-medium text-[#00D390] flex flex-col items-center md:items-start gap-1.5 ">
                    <div className="md:h-10 h-5">
                      <img className="h-full" src={downloadIcon} alt="" />
                    </div>
                    <p className="text-[#001931] text-[14px] md:text-[16px]">
                      Downloads
                    </p>
                    <span className="md:text-4xl text-xl font-extrabold text-[#001931]">
                      {downloadsSTR}
                    </span>
                  </div>

                  <div className="font-medium text-[#00D390] flex flex-col items-center md:items-start gap-1.5 ">
                    <div className="md:h-10 h-5">
                      <img className="h-full" src={ratingIcon} alt="" />
                    </div>
                    <p className="text-[#001931] text-[14px] md:text-[16px]">
                      Average Ratings
                    </p>
                    <span className="md:text-4xl text-xl font-extrabold text-[#001931]">
                      {ratingAvg}
                    </span>
                  </div>
                  <div className="font-medium text-[#00D390] flex flex-col items-center md:items-start gap-1.5 ">
                    <div className="md:h-10 h-5">
                      <img className="h-full" src={iconReview} alt="" />
                    </div>
                    <p className="text-[#001931] text-[14px] md:text-[16px]">
                      Total Reviews
                    </p>
                    <span className="md:text-4xl text-xl font-extrabold text-[#001931]">
                      {reviews}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => handleInstallation(appData)}
                  disabled={installation === false}
                  className="text-[#FFFFFF] bg-[#00D390] px-7 py-2 rounded-[6px] disabled:bg-[#00D39060] disabled:cursor-not-allowed cursor-pointer "
                >
                  {installation ? `Install Now (${size} MB)` : "Installed"}
                </button>
              </div>
            </div>
          </div>
        </div>
        {/* charts */}
        <div className=" h-[500px] py-10 border-b-1 border-[#001931]">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart
              layout="vertical"
              width={500}
              height={400}
              data={ratings}
              margin={{
                top: 20,
                right: 20,
                bottom: 20,
                left: 20,
              }}
            >
              <CartesianGrid stroke="#f5f5f5" />
              <XAxis type="number" />
              <YAxis dataKey="name" type="category" scale="band" />
              <Tooltip />
              <Legend />
              <Bar dataKey="count" barSize={40} fill="#413ea0" />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-10">
          <h3 className="text-2xl font-semibold text-[#001931] ">
            Description
          </h3>
          <p className="text-[#627382] mt-6">{description}</p>
        </div>
      </div>

      <ToastContainer
        position="right-center"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        transition={Bounce}
      />
    </div>
  );
};

export default AppDetails;
