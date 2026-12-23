import type { BudgetSelectOption, BudgetSelectOptionRow } from '@/interfaces/IBudget';

export function mapBudgetSelectOption(row: BudgetSelectOptionRow): BudgetSelectOption {
  
  return {
    budgetId: row.budget_id,
    budgetName: row.budget_name
  };
}