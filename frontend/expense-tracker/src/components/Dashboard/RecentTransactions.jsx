import React from "react";
import { LuArrowRight } from "react-icons/lu";
import { TransactionInfoCard } from "../Cards/TransactionInfoCard";
import moment from "moment";
export const RecentTransactions = ({ transactions, onSeeMore }) => {
  return (
    <div className="card">
      <div className="flex justify-between transactions-center">
        <h5 className="text-lg">Recent Transactions</h5>

        <button className="card-btn" onClick={onSeeMore}>
          See All
          <LuArrowRight className="text-base" />
        </button>
      </div>
      <div className="mt-6 ">
        {transactions?.slice(0, 5)?.map((transaction) => (
          <TransactionInfoCard
            key={transaction._id}
            title={
              transaction.type == "expense"
                ? transaction.category
                : transaction.source
            }
            icon={transaction.icon}
            date={moment(transaction.date).format("DD MMM YYYY")}
            amount={transaction.amount}
            type={transaction.type}
            hideDeleteBtn
          />
        ))}
      </div>
    </div>
  );
};
