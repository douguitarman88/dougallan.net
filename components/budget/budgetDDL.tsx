// src/components/TimeFilterSelect.tsx
'use client';

import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import type { FilterOption, FilterType } from '@/types/filters';

const DEFAULT_OPTIONS: FilterOption[] = [
  { value: '7days', label: 'Last 7 Days' },
  { value: 'month', label: 'Last Month' },
  { value: 'year', label: 'This Year' },
];

interface TimeFilterSelectProps {
  currentFilter: FilterType;
  options?: FilterOption[];
  className?: string;
}

export function TimeFilterSelect({
  currentFilter,
  options = DEFAULT_OPTIONS,
  className = '',
}: TimeFilterSelectProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const handleChange = (newFilter: FilterType) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('filter', newFilter);
    
    // Updates the URL (e.g., /budget?filter=month) and triggers server re-fetch
    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  return (
    <select
      value={currentFilter}
      onChange={(e) => handleChange(e.target.value as FilterType)}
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
