export type BudgetRecurringIncomeRow = {
  category_id: number,
  id: number,
  category_name: string, 
  planned_amount: number, 
  actual_amount: number,
  one_time_amount: number, 
  income_difference: number,
  is_recurring: boolean,
  recurring_expense_id: number,
  recurring_income_id: number
}
export interface BudgetRecurringIncome {
  categoryId: number,
  id: number,
  categoryName: string, 
  plannedAmount: number, 
  actualAmount: number,
  onetimeAmount: number, 
  incomeDifference: number,
  isRecurring: boolean,
  recurringExpenseId: number,
  recurringIncomeId: number
}