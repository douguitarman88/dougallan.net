import type { Budget, BudgetRow } from '@/interfaces/IBudget';

export function mapBudget(row: BudgetRow): Budget {
  return {
    budgetId: row.budget_id,
    budgetName: row.budget_name,
    budgetMonthYear: row.budget_month_year,
    startBalance: row.start_balance,
    endBalance: row.end_balance,
    increaseInSavings: row.increase_in_savings,
    decreaseInSavings: row.decrease_in_savings,
    createDate: row.created_at,
  };
}