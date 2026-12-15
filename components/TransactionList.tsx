import { Transaction } from "@/types/transaction";

export default function TransactionList({
  transactions,
}: {
  transactions: Transaction[];
}) {
  return (
    <div>
      <h4>Transaction History</h4>
      <ul>
        {transactions.map((transaction) => (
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
