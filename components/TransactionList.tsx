import { Transaction } from "@/types/transaction";

export default function TransactionList({
  transactions,
}: {
  transactions: Transaction[];
}) {
  return (
    <div>
      <h1 className="text-xl text-amber-400 font-semibold">Finance Tracker</h1>
      <div>
        <h3>Total Balance</h3>
        <p>{balance}</p>
        <h3>Total Income</h3>
        <p>{incomeSum}</p>
        <h3>Total Expense</h3>
        <p>{totalSpent}</p>
      </div>

      <ul>
        {transactions.map((transaction) => (
          <li key={transaction.id}>
            {transaction.date} | {transaction.amount} | {transaction.category}
          </li>
        ))}
      </ul>

      <div>
        <h1>Spent Per Category</h1>

        <ul>
          {Object.entries(spentPerCategory).map(([category, amount]) => (
            <li key={category}>
              {category}:{amount}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
