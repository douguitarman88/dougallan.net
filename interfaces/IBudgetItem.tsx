type BudgetItemRow = {
    id: number,
    categoryid: number,
    categoryname: string,
    plannedamount: number,
    actualamount: number,
    isrecurring: boolean  
}

export interface BudgetItem {
    id: number,
    categoryId: number;
    categoryName: string;
    plannedAmount: number;
    actualAmount: number;
    isRecurring: boolean;
}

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