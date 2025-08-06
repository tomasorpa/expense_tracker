import React from "react";
import { LuDownload } from "react-icons/lu";
import { TransactionInfoCard } from "../Cards/TransactionInfoCard";
import moment from "moment";

export const IncomeList = ({ transactions, onDownload, onDelete }) => {
  return (
    <div className="card">
      <div className="flex items-center justify-between">
        <h5 className="text-lg">Income Sources</h5>

        <button className="card-btn" onClick={onDownload}>
          <LuDownload className="text-base" /> Download
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2">
        {transactions?.map(({ amount, icon, _id, source, date }) => (
          <TransactionInfoCard
            amount={amount}
            date={moment(date).format("Do MMM YYYY")}
            icon={icon}
            title={source}
            type={"income"}
            key={_id}
            onDelete={() => onDelete(_id)}
          />
        ))}
      </div>
    </div>
  );
};
