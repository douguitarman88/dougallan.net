export type BudgetItemRow = {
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