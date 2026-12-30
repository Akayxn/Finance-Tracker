"use client";

import { Transaction } from "@/types/transaction";
import { transactions } from "@/data/transactions";
import { useState } from "react";
import TransactionList from "./TransactionList";
import { AddTransactionForm } from "./AddTransactionForm";

export default function TransactionPanel() {
  const [items, setItems] = useState<Transaction[]>(transactions);

  function addTransaction(transaction: Transaction) {
    const updatedTransaction = [...items, transaction];
    setItems(updatedTransaction);
  }

  return (
    <div>
      <TransactionList transactions={items}></TransactionList>
      <AddTransactionForm onAdd={addTransaction}></AddTransactionForm>
    </div>
  );
}
