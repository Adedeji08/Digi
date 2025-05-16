import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { LogoIcon } from "../assets/icons";

const Header = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const isAuthPage =
    location.pathname === "/signin" || location.pathname === "/signup";

  const handleClick = () => {
    navigate(isAuthPage ? "/" : "/dashboard");
  };

  return (
    <div className="flex justify-between px-8 py-4 border-b">
      <LogoIcon />
      <button
        onClick={handleClick}
        className="text-[#1C398E] font-semibold text-base"
      >
        {isAuthPage ? "Exit" : "Skip for now"}
      </button>
    </div>
  );
};

export default Header;
