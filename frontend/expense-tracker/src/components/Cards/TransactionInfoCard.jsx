import React from "react";
import {
  LuArrowRight,
  LuTrash2,
  LuTrendingDown,
  LuTrendingUp,
  LuUtensils,
} from "react-icons/lu";

export const TransactionInfoCard = ({
  title,
  icon,
  date,
  amount,
  type,
  hideDeleteBtn,
  onDelete
}) => {
  const getAmountStyles = () => {
    return type === "expense"
      ? "bg-red-50 text-red-500"
      : "bg-green-50 text-green-500";
  };
  return (
    <div className="flex group relative justify-between items-center gap-4 mt-2 p-3 rounded-lg hover:bg-gray-100/69">
      <div className="flex gap-3 items-center justify-center">
        <div className=" flex items-center justify-center h-12 w-12 text-lg bg-gray-100 text-gray-50 rounded-full">
          {icon ? (
            <img src={icon} alt="" className="w-8 h-8 object-cover" />
          ) : (
            <LuUtensils className="text-black" />
          )}
        </div>

        <div className="flex flex-col">
          <p className="text-sm text-gray-700 font-medium">{title}</p>
          <p className="text-xs text-gray-400 mt-0.5">{date}</p>
        </div>
      </div>

      <div className=" flex items-center gap-2 justify-between">
        {!hideDeleteBtn && (
          <button
            className="text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition:opacity cursor-pointer:"
            onClick={onDelete}
          >
            <LuTrash2 size={18} />
          </button>
        )}

      <div
        className={`flex items-center gap-2 px-3 py-1.5 rounded-md ${getAmountStyles()}`}
      >
        <h6 className="text-xs font-medium">
          {type === "expense" ? "-" : "+"} ${amount}
        </h6>
        {type === "expense" ? <LuTrendingDown /> : <LuTrendingUp />}
      </div>
      </div>
    </div>
  );
};
