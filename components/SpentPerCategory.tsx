export default function SpentPerCategory({
  spentPerCategory,
}: {
  spentPerCategory: Record<string, number>;
}) {
  return (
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
  );
}
