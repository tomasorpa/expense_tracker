import React from "react";
import { LuArrowRight } from "react-icons/lu";
import { TransactionInfoCard } from "../../components/Cards/TransactionInfoCard";
import moment from "moment";

export const ExpenseTransaction = ({ onSeeMore, transactions }) => {
  return (
    <div className="card">
      <div className="flex items-center justify-between">
        <h5 className="text-lg">Expenses</h5>
        <button className="card-btn" onClick={onSeeMore}>
          See All <LuArrowRight className="text-base" />
        </button>
      </div>
      <div className="mt-6">
        {transactions
          ?.slice(0, 5)
          .map(({ amount, icon, _id, category, date }) => (
            <TransactionInfoCard
              amount={amount}
              date={moment(date).format("Do MMM YYYY")}
              hideDeleteBtn
              icon={icon}
              title={category}
              type={"expense"}
              key={_id}
            />
          ))}
          
      </div>
    </div>
  );
};
