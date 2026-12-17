export type BudgetRow = {
  budgetname: string;
  budgetmonthyear: number; 
  startbalance: number;
  endbalance: number;
  increaseinsavings: number;
  decreaseinsavings: number; 
  createdate: string;
}

export interface Budget {
  budgetName: string;
  budgetMonthYear: number; 
  startBalance: number;
  endBalance: number;
  increaseInSavings: number;
  decreaseInSavings: number; 
  createDate: string;
}