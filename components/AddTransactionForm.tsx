"use client";

import { Transaction } from "@/types/transaction";
import { useState } from "react";

export const AddTransactionForm = () => {
  const [amount, setAmount] = useState("");
  const [currentCategory, setCurrentCategory] =
    useState<Transaction["category"]>("Billing");

  function handleLogging() {
    if (amount == "") return;
    const newTransaction: Transaction = {
      id: crypto.randomUUID(),
      date: new Date().toISOString().slice(0, 10),
      category: currentCategory,
      amount: Number(amount),
    };
    console.log(newTransaction);
  }

  return (
    <div>
      <p>Enter your amount</p>
      <input
        type="number"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />
      <button onClick={handleLogging}>Save</button>
      <p>You typed:{amount}</p>

      <select
        value={currentCategory}
        onChange={(e) =>
          setCurrentCategory(e.target.value as Transaction["category"])
        }
      >
        <option value="Billing">Billing</option>
        <option value="Hangout">Hangout</option>
        <option value="Personal Expense">Personal Expense</option>
        <option value="Fines">Fines</option>
        <option value="Salary">Salary</option>
        <option value="Side Business">Side Business</option>
        <option value="Stock Market">Stock Market</option>
      </select>
    </div>
  );
};
