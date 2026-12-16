type BudgetRecurringIncomeRow = {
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

export function mapBudgetRecurringIncome(row: BudgetRecurringIncomeRow): BudgetRecurringIncome {
  return {
    categoryId: row.categoryid,
    id: row.id,
    categoryName: row.categoryname, 
    plannedAmount: row.plannedamount, 
    actualAmount: row.actualamount,
    onetimeAmount: row.onetimeamount, 
    incomeDifference: row.incomedifference,
    isRecurring: row.isrecurring,
    recurringExpenseId: row.recurringexpenseid,
    recurringIncomeId: row.recurringincomeid
  };
}