import type { BudgetCategoryAmount, BudgetCategoryAmountRow } from '@/interfaces/IBudgetCategoryAmount';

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