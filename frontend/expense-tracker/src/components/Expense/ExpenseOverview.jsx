import React, { useEffect, useState } from "react";
import { prepareExpenseLineChartData } from "../../utils";
import { LuPlus } from "react-icons/lu";
import { CustomLineChart } from "../Charts/CustomLineChart";

export const ExpenseOverview = ({ transactions, openAddExpense }) => {
  const [chartData, setChartData] = useState([]);
  useEffect(() => {
    const result = prepareExpenseLineChartData(transactions);
    setChartData(result);
    return () => {};
  }, [transactions]);

  return (
    <div className="card">
      <div className="flex items-center justify-between gap-4">
        <div className="">
          <h5 className="text-lg">Expense Overview</h5>
          <p className="text-xs text-gray-400 mt-0.5">
            Track Your Spending Trends Over Time And Gain Insights Into Where
            Your Money Goes
          </p>
        </div>
        <button className="add-btn" onClick={openAddExpense}>
          <LuPlus className="text-lg" />
          Add Expense
        </button>
      </div>
      <div className="mt-10">
        <CustomLineChart data={chartData} dataKey="month" />
      </div>
    </div>
  );
};
