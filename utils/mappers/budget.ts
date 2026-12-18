import type { Budget, BudgetRow } from '@/interfaces/IBudget';

export function mapBudget(row: BudgetRow): Budget {
  return {
    budgetId: row.budgetid,
    budgetName: row.budgetname,
    budgetMonthYear: row.budgetmonthyear,
    startBalance: row.startbalance,
    endBalance: row.endbalance,
    increaseInSavings: row.increaseinsavings,
    decreaseInSavings: row.decreaseinsavings,
    createDate: row.createdate,
  };
}