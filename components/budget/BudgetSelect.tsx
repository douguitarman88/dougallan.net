// src/components/TimeFilterSelect.tsx
'use client';

import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import type { SelectOption, SelectedValue } from '@/interfaces/ISelectOption';

const selectOptions: SelectOption[] = [
  { label: 'Default Demo Budget', value: '1' },
  { label: 'March 2025 Test', value: '2' }
];

interface BudgetSelectProps {
  currentFilter: SelectedValue;
  options?: SelectOption[];
  className?: string;
}

export function BudgetSelect({
  currentFilter,
  options = selectOptions,
  className = '',
}: BudgetSelectProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const handleChange = (newFilter: SelectedValue) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('filter', newFilter);
    
    // Updates the URL (e.g., /budget?filter=month) and triggers server re-fetch
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  return (
    <select
      value={currentFilter}
      onChange={(e) => handleChange(e.target.value as SelectedValue)}
      className={`relative z-20 inline-flex text-sm font-medium bg-transparent text-[#1c2434] pr-8 pl-2 py-1.5 outline-hidden appearance-none cursor-pointer ${className}`}
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}
