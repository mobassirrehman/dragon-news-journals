import React from "react";
import logo from "../assets/logo.png";

const Header = () => {
  return (
    <div className="flex justify-center my-6 flex-col items-center ">
      <img className="w-[350px]" src={logo} alt="" />
      <p className="opacity-70 my-4">Journalism Without Fear or Favour</p>
    </div>
  );
};

export default Header;
