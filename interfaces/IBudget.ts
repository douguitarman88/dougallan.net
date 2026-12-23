export type BudgetRow = {
  budget_id: number,
  budget_name: string,
  budget_month_year: number,
  start_balance: number,
  end_balance: number,
  increase_in_savings: number,
  decrease_in_savings: number, 
  created_at: string
}

export interface Budget {
  budgetId: number,
  budgetName: string,
  budgetMonthYear: number,
  startBalance: number,
  endBalance: number,
  increaseInSavings: number,
  decreaseInSavings: number, 
  createDate: string
}

export type BudgetSelectOptionRow = {
  budget_id: number,
  budget_name: string
}

export interface BudgetSelectOption {
  budgetId: number,
  budgetName: string
}