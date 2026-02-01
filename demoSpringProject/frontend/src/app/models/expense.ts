export interface Expense {
  id?: number;
  budget: number;
  totalExpense: number;
  remaining: number;
  date: string;
  time: string;
  description: string;
  amount: number;
  paymentMode: string;
}
