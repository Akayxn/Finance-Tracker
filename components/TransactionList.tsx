"use client";
import { Transaction } from "@/types/transaction";
import { useState } from "react";

export default function TransactionList({
  transactions,
}: {
  transactions: Transaction[];
}) {
  type FilterType = "All" | "Income" | "Expense";
  const [buttonState, setButtonState] = useState<FilterType>("All");

  let visibleTransactions = transactions;
  if (buttonState == "Income")
    visibleTransactions = transactions.filter((vT) => vT.amount > 0);
  else if (buttonState == "Expense")
    visibleTransactions = transactions.filter((vT) => vT.amount < 0);
  else visibleTransactions = transactions;

  return (
    <div>
      <button onClick={() => setButtonState("All")}>All</button>
      <button onClick={() => setButtonState("Income")}>Income</button>
      <button onClick={() => setButtonState("Expense")}>Expense</button>
      <h4>Transaction History</h4>
      <p>Currently Showing {buttonState}</p>
      <ul>
        {visibleTransactions.map((transaction) => (
          <li key={transaction.id}>
            {transaction.date} |{" "}
            <span
              className={`${transaction.amount >= 0 ? "text-green-500" : "text-red-500"}`}
            >
              {transaction.amount}
            </span>{" "}
            | {transaction.category}
          </li>
        ))}
      </ul>
    </div>
  );
}
