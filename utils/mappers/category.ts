import type { CategorySelectOption, CategorySelectOptionRow } from '@/interfaces/ICategory';

export function mapCategorySelectOption(row: CategorySelectOptionRow): CategorySelectOption {
  return {
    categoryId: row.categoryid,
    categoryName: row.categoryname
  };
}