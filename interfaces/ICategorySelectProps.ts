import type { SelectedValue } from '@/interfaces/ISelectOption';
import type { CategorySelectOption } from '@/interfaces/ICategory';

export interface ICategorySelectProps {
  categoryId?: number;
  options?: CategorySelectOption[];
  onChange?: (categoryId: number) => void;
  name?: string;
  className?: string;
}