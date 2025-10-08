import React, { createContext } from "react";
import Header from "./Components/Header/Header";
import { Outlet, useLoaderData } from "react-router";
import Footer from "./Footer/Footer";

const Root = () => {
  const apps = useLoaderData();
  return (
    <div>
      <Header />
      
        <Outlet />
        <Footer/>
    </div>
  );
};

export default Root;

