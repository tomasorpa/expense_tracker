import React, { useState } from "react";
import { Input } from "../Inputs/Input";
import { EmojiPickerPopup } from "../EmojiPickerPopup";

export const AddIncomeForm = ({ onAddIncome }) => {
  const [income, setIncome] = useState({
    source: "",
    amount: "",
    date: "",
    icon: "",
  });
  const handleOnChange = (key, value) => {
    setIncome({ ...income, [key]: value });
  };
  return (
    <div>
      <EmojiPickerPopup
        onSelect={(selectedIcon) => handleOnChange("icon", selectedIcon)}
        icon={income.icon}
      />
      <Input
        name="source"
        value={income.source}
        label="Income Source"
        placeholder="Freelance, Salary, Gift, etc"
        onChange={({ target }) => handleOnChange("source", target.value)}
        type="text"
      />

      <Input
        value={income.amount}
        name="amount"
        label="Income Amount"
        placeholder="Amount"
        onChange={({ target }) => handleOnChange("amount", target.value)}
        type="number"
      />

      <Input
        value={income.date}
        name="date"
        label="Income Date"
        placeholder="Date"
        onChange={({ target }) => handleOnChange("date", target.value)}
        type="date"
      />

      <div className="flex justify-end mt-6">
        <button
          className="add-btn add-btn-fill"
          type="button"
          onClick={() => onAddIncome(income)}
        >
          Add Income
        </button>
      </div>
    </div>
  );
};
