import React, { useEffect, useState } from "react";
import { DashboardLayout } from "../../components/layouts/DashboardLayout";
import { useUserAuth } from "../../hooks/useUserAuth";
import toast from "react-hot-toast";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils";
import { ExpenseOverview } from "../../components/Expense/ExpenseOverview";
import { Modal } from "../../components/Modal";
import { AddExpenseForm } from "../../components/Expense/AddExpenseForm";
import { ExpenseList } from "../../components/Expense/ExpenseList";
import { DeleteAlert } from "../../components/DeleteAlert";

export const Expense = () => {
  useUserAuth();

  const [openAddExpense, setOpenAddExpense] = useState(false);

  const [isLoading, setIsLoading] = useState(false);
  const [expenseData, setExpenseData] = useState([]);
  const [openDeleteAlert, setOpenDeleteAlert] = useState({
    show: false,
    data: null,
  });

  const fetchExpenseDetails = async () => {
    if (isLoading) return;

    try {
      const response = await axiosInstance.get(
        API_PATHS.EXPENSE.GET_ALL_EXPENSE
      );

      if (response.data) {
        setExpenseData(response.data);
      }
    } catch (error) {
      console.log("Something Went Wrong.Please try again", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddExpense = async (expense) => {
    const { category, amount, date, icon } = expense;
    if (!category.trim()) {
      toast.error("Category is required.");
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
      const response = await axiosInstance.post(API_PATHS.EXPENSE.ADD_EXPENSE, {
        category,
        amount: Number(amount),
        date,
        icon,
      });

      if (response.data) {
        // Actualiza lista
        fetchExpenseDetails();
        setOpenAddExpense(false); // Cierra el modal
      }
    } catch (error) {
      console.error("Error adding Expense:", error);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const deleteExpense = async (id) => {
    if (!id) return;
    try {
      await axiosInstance.delete(API_PATHS.EXPENSE.DELETE_EXPENSE(id));
      setOpenDeleteAlert({
        show: false,
        data: null,
      });
      fetchExpenseDetails();
      toast.success("Expense Deleted Successfully");
    } catch (error) {
      console.error("Error Deleting Expense", error.message);
    }
  };

  const handleDownloadExpenseDetails = async () => {
    try {
      const response = await axiosInstance.get(
        API_PATHS.EXPENSE.DOWNLOAD_EXPENSE,
        {
          responseType: "blob",
        }
      );

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", "expense_details.xlsx");
      document.body.appendChild(link);
      link.click();
      link.parentNode.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Error downloading details", error.message);
      toast.error("Failed To Download Expense Details");
    }
  };

  useEffect(() => {
    fetchExpenseDetails();

    return () => {};
  }, []);

  return (
    <DashboardLayout activeMenu="Expense">
      <div className="my-5 mx-auto">
        <div className="grid grid-cols-1 gap-6">
          <div className="">
            <ExpenseOverview
              transactions={expenseData}
              openAddExpense={() => setOpenAddExpense(true)}
            />
          </div>

          <ExpenseList
            transactions={expenseData}
            onDownload={handleDownloadExpenseDetails}
            onDelete={(id) => {
              setOpenDeleteAlert({
                show: true,
                data: id,
              });
            }}
          ></ExpenseList>
        </div>
        <Modal
          isOpen={openAddExpense}
          onClose={() => setOpenAddExpense(false)}
          title="Add Expense"
        >
          <AddExpenseForm onAddExpense={handleAddExpense} />
        </Modal>
        <Modal
          isOpen={openDeleteAlert.show}
          onClose={() => setOpenDeleteAlert({ show: false, data: null })}
          title="Delete Expense"
        >
          <DeleteAlert
            content="Are You Sure Your Want To Delete This Expense Item?"
            onDelete={() => {
              deleteExpense(openDeleteAlert.data);
            }}
          />
        </Modal>
      </div>
    </DashboardLayout>
  );
};
