"use client";

import { Transaction } from "@/types/transaction";
import { transactions } from "@/data/transactions";
import { useState } from "react";
import TransactionList from "./TransactionList";

export default function TransactionPanel() {
  const [items, setItems] = useState<Transaction[]>(transactions);

  function addTransaction(transaction: Transaction) {
    const updatedTransaction = [...items, transaction];
    setItems(updatedTransaction);
  }

  return (
    <div>
      <TransactionList transactions={items}></TransactionList>
    </div>
  );
}
