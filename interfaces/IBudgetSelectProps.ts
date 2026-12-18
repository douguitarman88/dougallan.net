import type { SelectedValue } from '@/interfaces/ISelectOption';
import type { BudgetSelectOption } from '@/interfaces/IBudget';

export interface IBudgetSelectProps {
  budgetId: SelectedValue;
  options?: BudgetSelectOption[];
  className?: string;
}