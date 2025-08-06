import React from "react";
import { BALANCE_DATA, COLORS } from "../../utils";
import CustomPieChart from "../Charts/CustomPieChart";

export const FinanceOverview = ({
  totalExpense,
  totalIncome,
  totalBalance,
}) => {
  const data = BALANCE_DATA(totalExpense, totalIncome, totalBalance);

  return (
    <div className="card ">
      <div
        className="flex items-center justify-between
        "
      >
        <h5 className="text-lg">Financial Overview</h5>
      </div>
      <CustomPieChart
        data={data}
        label="Total Balance"
        totalAmount={`${totalBalance}`}
        colors={COLORS}
        showTextAnchor
      />
    </div>
  );
};
