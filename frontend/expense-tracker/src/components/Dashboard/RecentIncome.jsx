import moment from "moment";
import React from "react";
import { LuArrowRight } from "react-icons/lu";
import { TransactionInfoCard } from "../Cards/TransactionInfoCard";

const RecentIncome = ({ onSeeMore, transactions }) => {
    console.warn(transactions)
  return (
    <div className="card">
      <div className="flex items-center justify-between">
        <h5 className="text-lg">Income</h5>

        <button className="card-btn" onClick={onSeeMore}>
          See All
          <LuArrowRight className="text-base" />
        </button>
      </div>

      <div className="mt-6">
        {transactions
          ?.slice(0, 5)
          ?.map(({ amount, icon, _id, source, date }) => (
            <TransactionInfoCard
              amount={amount}
              date={moment(date).format("Do MMM YYYY")}
              hideDeleteBtn
              icon={icon}
              title={source}
              type={"income"}
              key={_id}
            />
          ))}
      </div>
    </div>
  );
};

export default RecentIncome;
