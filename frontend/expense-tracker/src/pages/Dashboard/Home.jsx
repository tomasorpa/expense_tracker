import React, { useEffect, useState } from "react";
import { DashboardLayout } from "../../components/layouts/DashboardLayout";
import { useUserAuth } from "../../hooks/useUserAuth";
import { useNavigate } from "react-router-dom";
import axiosInstance from "../../utils/axiosInstance";
import { addThousandSeparator, API_PATHS } from "../../utils";
import { InfoCard } from "../../components/Cards/InfoCard";
import { LuHandCoins, LuWalletMinimal } from "react-icons/lu";
import { IoMdCard } from "react-icons/io";
import { RecentTransactions } from "../../components/Dashboard/RecentTransactions";
import { FinanceOverview } from "../../components/Dashboard/FinanceOverview";
import { ExpenseTransaction } from "./ExpenseTransaction";
import { Last30DaysExpenses } from "./last30DaysExpenses";
import {
  RecentIncomeChart,
} from "../../components/Dashboard/RecentIncomeWithChart";
import RecentIncome from "../../components/Dashboard/RecentIncome";
export const Home = () => {
  useUserAuth();

  const navigate = useNavigate();
  const [dashboardData, setDashboardData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const fetchDashboardData = async () => {
    if (isLoading) return;
    setIsLoading(true);
    try {
      const response = await axiosInstance.get(API_PATHS.DASHBOARD.GET_DATA);
      if (response.data) {
        setDashboardData(response.data);
      }
    } catch (error) {
      console.error("Something went wrong. Please try again", error);
    } finally {
      setIsLoading(false);
    }
  };
  useEffect(() => {
    fetchDashboardData();
  }, []);
  console.log(dashboardData);
  return (
    <DashboardLayout activeMenu="Dashboard">
      <div className="my-5 mx-auto ">
        <div className="grid w-full grid-cols-1 md:grid-cols-3 gap-6">
          <InfoCard
            value={addThousandSeparator(dashboardData?.totalBalance) || 0}
            label={"Total Balance"}
            icon={<IoMdCard />}
            color="bg-blue-300"
          />
          <InfoCard
            value={addThousandSeparator(dashboardData?.totalIncome) || 0}
            label={"Total Income"}
            icon={<IoMdCard />}
            color="bg-green-300"
          />
          <InfoCard
            value={addThousandSeparator(dashboardData?.totalExpense) || 0}
            label={"Total Expense"}
            icon={<IoMdCard />}
            color="bg-red-400"
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
         <RecentTransactions
            transactions={dashboardData?.recentTransactions}
            onSeeMore={() => navigate("/expense")}
          />

          <FinanceOverview
            totalExpense={dashboardData?.totalExpense}
            totalIncome={dashboardData?.totalIncome}
            totalBalance={dashboardData?.totalBalance}
          />
          <ExpenseTransaction
            transactions={dashboardData?.last30DaysExpenses?.transactions || []}
            onSeeMore={() => navigate("/expense")}
          />
          <Last30DaysExpenses
            data={dashboardData?.last30DaysExpenses?.transactions || []}
          />

          <RecentIncomeChart
            data={
              dashboardData?.last60DaysIncomeTransactions?.transactions?.slice(
                0,
                4
              ) || []
            }
            totalIncome={dashboardData?.totalIncome || 0}
          />
          <RecentIncome
            transactions={
              dashboardData?.last60DaysIncomeTransactions?.transactions || []
            }
            onSeeMore={() => "/income"}
          />
        </div>
      </div>
    </DashboardLayout>
  );
};
