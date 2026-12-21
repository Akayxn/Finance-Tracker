import SpentPerCategory from "@/components/SpentPerCategory";
import Summary from "@/components/Summary";
import TransactionList from "@/components/TransactionList";
import { transactions } from "@/data/transactions";
import { AddTransactionForm } from "@/components/AddTransactionForm";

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
      <Summary balance={balance} income={incomeSum} expense={totalSpent} />

      <TransactionList transactions={transactions}></TransactionList>

      <SpentPerCategory spentPerCategory={spentPerCategory}></SpentPerCategory>

      <AddTransactionForm></AddTransactionForm>
    </div>
  );
}
