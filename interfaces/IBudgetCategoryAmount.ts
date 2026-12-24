export type BudgetCategoryAmountRow = {
  category_id: number, 
  id: number,
  category_name: string,
  planned_amount: number, 
  actual_amount: number,
  one_time_amount: number, 
  expenses_difference: number,
  is_recurring: boolean,
  recurring_expense_id: number,
  recurring_income_id: number
};

export interface BudgetCategoryAmount {
  categoryId: number, 
  id: number,
  categoryName: string,
  plannedAmount: number, 
  actualAmount: number,
  onetimeAmount: number, 
  expensesDifference: number,
  isRecurring: boolean,
  recurringExpenseid: number,
  recurringIncomeid: number
};