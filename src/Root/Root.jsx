import React from "react";
import Header from "../Components/Header";
import Footer from "../Components/Footer";
import { Outlet, useNavigation } from "react-router";
import { ScaleLoader } from "react-spinners";
import { Bounce, ToastContainer } from "react-toastify";

const Root = () => {
  const navigation = useNavigation();
  const isLoading = navigation.state === "loading";
  return (
    <div>
      <Header></Header>
      {isLoading && (
        <div className="flex justify-center items-center h-screen">
          <ScaleLoader color="#00D390" />
        </div>
      )}
      <Outlet></Outlet>
      <Footer></Footer>

      <ToastContainer
        position="top-right"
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

export default Root;
