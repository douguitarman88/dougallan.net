import { BudgetRecurringIncome, BudgetRecurringIncomeRow } from '@/interfaces/IBudgetRecurringIncome';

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