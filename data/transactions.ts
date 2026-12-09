import type { Transaction } from "@/types/transaction";

export const transactions: Transaction[] = [
  { id: "1", date: "2026-12-01", amount: 50000, category: "Salary" },
  { id: "2", date: "2026-12-03", amount: -1200, category: "Hangout" },
  { id: "3", date: "2026-12-05", amount: -3500, category: "Billing" },
  { id: "4", date: "2026-12-07", amount: 8000, category: "Side Business" },
  { id: "5", date: "2026-12-08", amount: -500, category: "Fines" },
];
