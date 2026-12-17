export type BudgetCategoryAmountRow = {
  categoryid: number, 
  id: number,
  categoryname: string,
  plannedamount: number, 
  actualamount: number,
  onetimeamount: number, 
  expensesdifference: number,
  isrecurring: boolean,
  recurringexpenseid: number,
  recurringincomeid: number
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