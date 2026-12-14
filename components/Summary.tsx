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
      <div className="border-2 rounded-lg p-2">
        <h3 className="text-xl font-light">Total Balance</h3>
        <p className="text-2xl font-semibold">{balance}</p>
      </div>
      <div className="border-2 rounded-lg p-2">
        <h3 className="text-xl font-light ">Total Income</h3>
        <p className="font-semibold text-2xl">{income}</p>
      </div>
      <div className="border-2 rounded-lg p-2">
        <h3 className="text-xl font-light">Total Expense</h3>
        <p className="font-semibold text-2xl">{expense}</p>
      </div>
    </div>
  );
}
