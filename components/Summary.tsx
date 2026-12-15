import SummaryCard from "./SummaryCard";

export default function Summary({
  balance,
  income,
  expense,
}: {
  balance: number;
  income: number;
  expense: number;
}) {
  return (
    <div className="flex gap-4">
      <SummaryCard name="Total Balance" value={balance}></SummaryCard>
      <SummaryCard name="Total Income" value={income}></SummaryCard>
      <SummaryCard name="Total Expense" value={expense}></SummaryCard>
    </div>
  );
}
