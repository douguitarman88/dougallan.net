type BudgetRow = {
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

export function mapBudget(row: BudgetRow): Budget {
  return {
    budgetName: row.budgetname,
    budgetMonthYear: row.budgetmonthyear,
    startBalance: row.startbalance,
    endBalance: row.endbalance,
    increaseInSavings: row.increaseinsavings,
    decreaseInSavings: row.decreaseinsavings,
    createDate: row.createdate
  };
}