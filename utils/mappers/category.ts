import type { CategorySelectOption, CategorySelectOptionRow } from '@/interfaces/ICategory';

export function mapCategorySelectOption(row: CategorySelectOptionRow): CategorySelectOption {
  return {
    categoryId: row.category_id,
    categoryName: row.category_name
  };
}