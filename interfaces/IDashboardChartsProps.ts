import { Budget } from '@/interfaces/IBudget';
import { BudgetCategoryAmount } from '@/interfaces/IBudgetCategoryAmount';
import { BudgetRecurringIncome } from '@/interfaces/IBudgetRecurringIncome';
import { Transaction } from '@/interfaces/ITransaction';

export interface IDashboardChartsProps {
  budget: Budget;
  budgetCategoryAmounts: BudgetCategoryAmount[];
  budgetRecurringIncome: BudgetRecurringIncome[];
  transactions: Transaction[];
}