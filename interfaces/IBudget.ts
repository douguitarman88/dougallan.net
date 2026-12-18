export type BudgetRow = {
  budgetid: number,
  budgetname: string,
  budgetmonthyear: number,
  startbalance: number,
  endbalance: number,
  increaseinsavings: number,
  decreaseinsavings: number, 
  createdate: string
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
  budgetid: number,
  budgetname: string
}

export interface BudgetSelectOption {
  budgetId: number,
  budgetName: string
}