"use client";

import { useState } from "react";

export const AddTransactionForm = () => {
  const [amount, setAmount] = useState("");
  return (
    <div>
      <p>Enter your amount</p>
      <input
        type="number"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />
      <button onClick={() => handleLogging(amount)}>Save</button>
      <p>You typed:{amount}</p>
    </div>
  );
};

function handleLogging(amount: string) {
  console.log(amount);
}
