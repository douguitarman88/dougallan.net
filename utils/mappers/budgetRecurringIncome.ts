import { BudgetRecurringIncome, BudgetRecurringIncomeRow } from '@/interfaces/IBudgetRecurringIncome';

export function mapBudgetRecurringIncome(row: BudgetRecurringIncomeRow): BudgetRecurringIncome {
  return {
    categoryId: row.category_id,
    id: row.id,
    categoryName: row.category_name, 
    plannedAmount: row.planned_amount, 
    actualAmount: row.actual_amount,
    onetimeAmount: row.one_time_amount, 
    incomeDifference: row.income_difference,
    isRecurring: row.is_recurring,
    recurringExpenseId: row.recurring_expense_id,
    recurringIncomeId: row.recurring_income_id
  };
}