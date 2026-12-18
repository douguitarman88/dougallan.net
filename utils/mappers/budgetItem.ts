import { BudgetItem, BudgetItemRow } from '@/interfaces/IBudgetItem';

export function mapBudgetItem(row: BudgetItemRow): BudgetItem {
  return {
    id: row.categoryid,
    categoryId: row.categoryid,
    categoryName: row.categoryname,
    plannedAmount: row.plannedamount,
    actualAmount: row.actualamount,
    isRecurring: row.isrecurring
  };
}