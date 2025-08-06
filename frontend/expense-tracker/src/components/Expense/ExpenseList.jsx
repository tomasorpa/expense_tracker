import moment from 'moment';
import React from 'react'
import { TransactionInfoCard } from '../Cards/TransactionInfoCard';
import { LuDownload } from 'react-icons/lu';

export const ExpenseList =  ({ transactions, onDownload, onDelete }) => {
  return (
    <div className="card">
      <div className="flex items-center justify-between">
        <h5 className="text-lg">Expense Categories</h5>

        <button className="card-btn" onClick={onDownload}>
          <LuDownload className="text-base" /> Download
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2">
        {transactions?.map(({ amount, icon, _id, category, date }) => (
          <TransactionInfoCard
            amount={amount}
            date={moment(date).format("Do MMM YYYY")}
            icon={icon}
            title={category}
            type={"expense"}
            key={_id}
            onDelete={() => onDelete(_id)}
          />
        ))}
      </div>
    </div>
  );
};