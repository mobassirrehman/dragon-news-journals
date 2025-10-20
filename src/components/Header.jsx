import React from "react";
import logo from "../assets/logo.png";
import { format } from "date-fns";

const Header = () => {
  return (
    <div className="flex justify-center my-6 flex-col items-center ">
      <img className="w-[350px]" src={logo} alt="" />
      <p className="text-accent my-4">Journalism Without Fear or Favour</p>
      <p>{format(new Date(), "EEEE, MMMM d, yyyy")}</p>
    </div>
  );
};

export default Header;
