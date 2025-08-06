import React, { useState } from "react";
import { Input } from "../Inputs/Input";
import { EmojiPickerPopup } from "../EmojiPickerPopup";

export const AddExpenseForm = ({ onAddExpense }) => {
  const [expense, setExpense] = useState({
    category: "",
    amount: "",
    date: "",
    icon: "",
  });
  const handleOnChange = (key, value) => {
    setExpense({ ...expense, [key]: value });
  };
  return (
    <div>
      <EmojiPickerPopup
        onSelect={(selectedIcon) => handleOnChange("icon", selectedIcon)}
        icon={expense.icon}
      />
      <Input
        name="category"
        value={expense.category}
        label="Expense category"
        placeholder="Freelance, Salary, Gift, etc"
        onChange={({ target }) => handleOnChange("category", target.value)}
        type="text"
      />

      <Input
        value={expense.amount}
        name="amount"
        label="Expense Amount"
        placeholder="Amount"
        onChange={({ target }) => handleOnChange("amount", target.value)}
        type="number"
      />

      <Input
        value={expense.date}
        name="date"
        label="Expense Date"
        placeholder="Date"
        onChange={({ target }) => handleOnChange("date", target.value)}
        type="date"
      />

      <div className="flex justify-end mt-6">
        <button
          className="add-btn add-btn-fill"
          type="button"
          onClick={() => onAddExpense(expense)}
        >
          Add Expense
        </button>
      </div>
    </div>
  );
};
