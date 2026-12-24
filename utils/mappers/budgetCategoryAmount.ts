import type { BudgetCategoryAmount, BudgetCategoryAmountRow } from '@/interfaces/IBudgetCategoryAmount';

export function mapBudgetCategoryAmount(row: BudgetCategoryAmountRow): BudgetCategoryAmount {
  return {
    categoryId: row.category_id, 
    id: row.category_id,
    categoryName: row.category_name,
    plannedAmount: row.planned_amount, 
    actualAmount: row.actual_amount,
    onetimeAmount: row.one_time_amount, 
    expensesDifference: row.expenses_difference,
    isRecurring: row.is_recurring,
    recurringExpenseid: row.recurring_expense_id,
    recurringIncomeid: row.recurring_income_id
  };
}