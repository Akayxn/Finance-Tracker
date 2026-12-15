export default function SummaryCard({
  name,
  value,
}: {
  name: string;
  value: number;
}) {
  return (
    <div className="border-2 rounded-lg p-2">
      <h3 className="text-xl font-light">{name}</h3>
      <p
        className={`text-2xl font-semibold ${value >= 0 ? "text-green-500" : "text-red-500"} `}
      >
        {value}
      </p>
    </div>
  );
}
