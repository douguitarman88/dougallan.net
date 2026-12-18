import type { SelectedValue } from '@/interfaces/ISelectOption';
import type { CategorySelectOption } from '@/interfaces/ICategory';

export interface ICategorySelectProps {
  categoryId: SelectedValue;
  options?: CategorySelectOption[];
  className?: string;
}