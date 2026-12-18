export type BudgetRecurringIncomeRow = {
  categoryid: number,
  id: number,
  categoryname: string, 
  plannedamount: number, 
  actualamount: number,
  onetimeamount: number, 
  incomedifference: number,
  isrecurring: boolean,
  recurringexpenseid: number,
  recurringincomeid: number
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