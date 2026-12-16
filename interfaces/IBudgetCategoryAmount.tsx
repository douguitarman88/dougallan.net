type BudgetCategoryAmountRow = {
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

export function mapBudgetCategoryAmount(row: BudgetCategoryAmountRow): BudgetCategoryAmount {
  return {
    categoryId: row.categoryid, 
    id: row.categoryid,
    categoryName: row.categoryname,
    plannedAmount: row.plannedamount, 
    actualAmount: row.actualamount,
    onetimeAmount: row.onetimeamount, 
    expensesDifference: row.expensesdifference,
    isRecurring: row.isrecurring,
    recurringExpenseid: row.recurringexpenseid,
    recurringIncomeid: row.recurringincomeid
  };
}