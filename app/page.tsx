import { transactions } from "@/data/transactions";

export default function Page() {
  return (
    <div>
      <h1 className="text-xl text-amber-400 font-semibold">Finance Tracker</h1>
      <ul>
        {transactions.map((transaction) => (
          <li key={transaction.id}>
            {transaction.date} | {transaction.amount} | {transaction.category}
          </li>
        ))}
      </ul>
    </div>
  );
}
