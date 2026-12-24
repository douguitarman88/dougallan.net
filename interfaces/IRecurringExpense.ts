type RecurringExpenseRow = {
  recurring_expense_id: number,
  category_name: string, 
  planned_amount: number, 
  actual_amount: number
}

export interface RecurringExpense {
  recurringExpenseId: number,
  categoryName: string, 
  plannedAmount: number, 
  actualAmount: number
}

export function mapRecurringExpense(row: RecurringExpenseRow): RecurringExpense {
  return {
    recurringExpenseId: row.recurring_expense_id,
    categoryName: row.category_name, 
    plannedAmount: row.planned_amount, 
    actualAmount: row.actual_amount
  };
}