import type { BudgetSelectOption, BudgetSelectOptionRow } from '@/interfaces/IBudget';

export function mapBudgetSelectOption(row: BudgetSelectOptionRow): BudgetSelectOption {
  return {
    budgetId: row.budgetid,
    budgetName: row.budgetname
  };
}