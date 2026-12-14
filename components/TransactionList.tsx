import { Transaction } from "@/types/transaction";

export default function TransactionList({
  transactions,
}: {
  transactions: Transaction[];
}) {
  return (
    <ul>
      {transactions.map((transaction) => (
        <li key={transaction.id}>
          {transaction.date} | {transaction.amount} | {transaction.category}
        </li>
      ))}
    </ul>
  );
}
