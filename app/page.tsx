import TransactionList from "@/components/TransactionList";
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

  return <TransactionList transactions={transactions} />;
}
