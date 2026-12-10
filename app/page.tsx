import { transactions } from "@/data/transactions";

export default function Page() {
  const incomeTransactions = transactions.filter(
    (transaction) => transaction.amount > 0,
  );

  const expenseTransactions = transactions.filter(
    (transaction) => transaction.amount < 0,
  );

  const incomeSum = incomeTransactions.reduce(
    (sum, income) => sum + income.amount,
    0,
  );

  const totalSpent = expenseTransactions.reduce(
    (sum, expense) => sum + expense.amount,
    0,
  );

  const spentPerCategory = expenseTransactions.reduce(
    (acc, curr) => {
      if (acc[curr.category]) acc[curr.category] += curr.amount;
      else acc[curr.category] = curr.amount;

      return acc;
    },
    {} as Record<string, number>,
  );

  const balance = incomeSum + totalSpent;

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
