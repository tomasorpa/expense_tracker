import React from "react";
import CARD from "../../assets/img/card.jpg";
import { LuTrendingUpDown } from "react-icons/lu";
export const AuthLayout = ({ children }) => {
  return (
    <div className="flex ">
      <div className="h-screen px-12 p-8 w-screen md:w[60vw]">
        <h2 className="text-lg font-medium text-black">Expense Tracker</h2>
        {children}
      </div>

      <div className="hidden md:flex w-[50vw] h-screen bg-blue-50 bg-auth-bg-img bg-cover bg-no-repeat overflow-hidden p-8 relative z-0">
        <div className="absolute w-48 h-48 border-blue-600 top-[50px] border-8 rounded-[40px] -right-20"></div>
        <div className="absolute w-40 h-48 bg-blue-300 -bottom-10 -left-20 rounded-lg"></div>

        <div className="grid grid-cols-1 z-20 self-start w-full">
          <StatsInfoCard
            label={"Track Your Income & Expenses"}
            value={"$430.000"}
            icon={<LuTrendingUpDown />}
          />
        </div>
        <img
          className="absolute left-1/2 -translate-x-1/2 justify-center w-64 lg:w-[90%] bottom-10 rounded-2xl shadow-lg shadow-blue-950/15"
          src={CARD}
          alt="decoration image"
        />
      </div>
    </div>
  );
};

const StatsInfoCard = ({ label, value, icon }) => {
  return (
    <div className="flex gap-3 bg-white rounded-2xl p-4 shadow-lg shadow-blue-400/15 border border-gray-200/50">
      <div className="bg-primary h-10 w-10 text-white rounded-full text-[26px] justify-center flex items-center drop-shadow-xl">
        {icon}
      </div>
      <div>
        <h6 className="text-xs text-gray-500 ">{label}</h6>
        <span className="text-[20px] font-medium">{value}</span>
      </div>
    </div>
  );
};
