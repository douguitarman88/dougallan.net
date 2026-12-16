type RecurringExpenseRow = {
  id: number,
  categoryname: string, 
  plannedamount: number, 
  actualamount: number
}

export interface RecurringExpense {
  id: number,
  categoryName: string, 
  plannedAmount: number, 
  actualAmount: number
}

export function mapRecurringExpense(row: RecurringExpenseRow): RecurringExpense {
  return {
    id: row.id,
    categoryName: row.categoryname, 
    plannedAmount: row.plannedamount, 
    actualAmount: row.actualamount
  };
}