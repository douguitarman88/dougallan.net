type RecurringIncomeRow = {
  id: number,
  categoryname: string, 
  plannedamount: number, 
  actualamount: number
}

export interface RecurringIncome {
  id: number,
  categoryName: string, 
  plannedAmount: number, 
  actualAmount: number
}

export function mapRecurringIncome(row: RecurringIncomeRow): RecurringIncome {
  return {
    id: row.id,
    categoryName: row.categoryname, 
    plannedAmount: row.plannedamount, 
    actualAmount: row.actualamount
  };
}