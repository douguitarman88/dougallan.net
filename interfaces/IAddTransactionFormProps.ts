import { CategorySelectOption } from "@/interfaces/ICategory";

export interface IAddTransactionFormProps {
  budgetId: number;
  categoryOptions: CategorySelectOption[];
  onSuccess?: () => void;
  onCancel?: () => void;
}