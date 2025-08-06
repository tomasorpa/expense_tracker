import React, { useEffect, useState } from "react";
import { DashboardLayout } from "../../components/layouts/DashboardLayout";
import { IncomeOverview } from "../../components/Income/IncomeOverview";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils";
import { useUserAuth } from "../../hooks/useUserAuth";
import { Modal } from "../../components/Modal";
import { AddIncomeForm } from "../../components/Income/AddIncomeForm";
import toast from "react-hot-toast";
import { IncomeList } from "../../components/Income/IncomeList";
import { DeleteAlert } from "../../components/DeleteAlert";

export const Income = ({ transactions, onAddIncome }) => {
  useUserAuth();
  const [openAddIncome, setOpenAddIncome] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [incomeData, setIncomeData] = useState([]);
  const [openDeleteAlert, setOpenDeleteAlert] = useState({
    show: false,
    data: null,
  });

  const fetchIncomeDetails = async () => {
    if (isLoading) return;

    try {
      const response = await axiosInstance.get(API_PATHS.INCOME.GET_ALL_INCOME);

      if (response.data) {
        setIncomeData(response.data);
      }
    } catch (error) {
      console.log("Something Went Wrong.Please try again", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddIncome = async (income) => {
    const { source, amount, date, icon } = income;
    if (!source.trim()) {
      toast.error("Source is required.");
      return;
    }

    if (!amount || isNaN(amount) || Number(amount) <= 0) {
      toast.error("Amount must be a number greater than 0.");
      return;
    }

    if (!date) {
      toast.error("Date is required.");
      return;
    }

    setIsLoading(true);

    try {
      const response = await axiosInstance.post(API_PATHS.INCOME.ADD_INCOME, {
        source,
        amount: Number(amount),
        date,
        icon,
      });

      if (response.data) {
        fetchIncomeDetails();
        setOpenAddIncome(false);
      }
    } catch (error) {
      console.error("Error adding income:", error);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const deleteIncome = async (id) => {
    if (!id) return;
    try {
      await axiosInstance.delete(API_PATHS.INCOME.DELETE_INCOME(id));
      setOpenDeleteAlert({
        show: false,
        data: null,
      });
      fetchIncomeDetails()
      toast.success("Income Deleted Successfully");
    } catch (error) {
      console.error("Error Deleting Income", error.message);
    }
  };

  const handleDownloadIncomeDetails = async () => {
    try {
      const response = await axiosInstance.get(
        API_PATHS.INCOME.DOWNLOAD_INCOME,
        {
          responseType: "blob",
        }
      );

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "Income_details.xlsx");
      document.body.appendChild(link);
      link.click();
      link.parentNode.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Error downloading details", error.message);
      toast.error("Failed To Download Income Details");
    }
  };
  useEffect(() => {
    fetchIncomeDetails();
  }, []);

  return (
    <DashboardLayout activeMenu="Income">
      <div className="my-5 mx-auto ">
        <div className="grid grid-cols-1 gap-6">
          <div>
            <IncomeOverview
              transactions={incomeData}
              onAddIncome={() => setOpenAddIncome(true)}
            />
          </div>

          <IncomeList
            transactions={incomeData}
            onDownload={handleDownloadIncomeDetails}
            onDelete={(id) => {
              setOpenDeleteAlert({
                show: true,
                data: id,
              });
            }}
          />
        </div>

        <Modal
          isOpen={openAddIncome}
          onClose={() => setOpenAddIncome(false)}
          title="Add Income"
        >
          <AddIncomeForm onAddIncome={handleAddIncome} />
        </Modal>

        <Modal
          isOpen={openDeleteAlert.show}
          onClose={() => setOpenDeleteAlert({ show: false, data: null })}
          title="Delete Income"
        >
          <DeleteAlert
            content="Are You Sure Your Want To Delete This Income Item?"
            onDelete={() => {
              deleteIncome(openDeleteAlert.data);
            }}
          />
        </Modal>
      </div>
    </DashboardLayout>
  );
};
