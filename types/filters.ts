export type FilterType = '7days' | 'month' | 'year';

export interface FilterOption {
  value: FilterType;
  label: string;
}