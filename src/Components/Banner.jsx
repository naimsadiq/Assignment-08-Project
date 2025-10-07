import React from "react";
import hero from "../assets/hero.png";

const Banner = () => {
  return (
    <div className="mt-20 text-center">
      <div id="text-content">
        <h1 className="text-2xl md:text-7xl font-bold text-[#001931] md:w-2xl mx-auto ">
          We Build{" "}
          <span className="bg-linear-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent">
            Productive
          </span>{" "}
          Apps
        </h1>
        <p className="text-sm md:text-xl text-[#627382] mt-4 md:w-6xl mx-auto  ">
          At HERO.IO, we craft innovative apps designed to make everyday life
          simpler, smarter, and more exciting.Our goal is to turn your ideas
          into digital experiences that truly make an impact.
        </p>
        <div className="my-10 flex flex-col md:flex-row gap-3 md:justify-center items-center ">
          <a
            href="https://play.google.com/store/apps"
            target="_blank"
            className="btn btn-wide"
          >
            Google Play
          </a>
          <a
            href="https://www.apple.com/app-store/"
            target="_blank"
            className="btn btn-wide"
          >
            App Store
          </a>
        </div>
      </div>
      <div id="img-content" className="mx-auto md:w-[923px] px-3 md:px-0">
        <img src={hero} alt="hero image" />
      </div>
    </div>
  );
};

export default Banner;
