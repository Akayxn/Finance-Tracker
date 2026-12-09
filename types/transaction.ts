export type Transaction = {
  id: string;
  date: string;
  category:
    | "Billing"
    | "Hangout"
    | "Personal Expense"
    | "Fines"
    | "Salary"
    | "Side Business"
    | "Stock Market";
  amount: number;
};
