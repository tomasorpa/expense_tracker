import React from "react";

export const InfoCard = ({ value, label, icon, color }) => {
  return (
    <div className="flex bg-white gap-6 p-6 rounded-2xl shadow-md shadow-gray-100 border border-gray-200/50">
      <div
        className={`w-14 h-14 flex items-center justify-center text-[26px] text-white ${color} rounded-full drop-shadow-xl`}
      >
        {icon}
      </div>
      <div>
        <h6 className="text-sm text-gray-500 mb-1">{label}</h6>
        <span className="text-[22px] font-medium">${value}</span>
      </div>
    </div>
  );
};
