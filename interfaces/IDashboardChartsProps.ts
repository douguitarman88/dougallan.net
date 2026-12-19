import { Budget } from '@/interfaces/IBudget';
import { BudgetCategoryAmount } from '@/interfaces/IBudgetCategoryAmount';
import { BudgetRecurringIncome } from '@/interfaces/IBudgetRecurringIncome';
import { Transaction } from '@/interfaces/ITransaction';
import { CategorySelectOption } from '@/interfaces/ICategory';

export interface IDashboardChartsProps {
  budget: Budget;
  budgetCategoryAmounts: BudgetCategoryAmount[];
  budgetRecurringIncome: BudgetRecurringIncome[];
  transactions: Transaction[];
  categorySelectOptions: CategorySelectOption[];
}