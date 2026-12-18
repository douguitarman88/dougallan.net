'use client';

import { useRouter } from 'next/navigation';
import type { SelectedValue } from '@/interfaces/ISelectOption';
import { IBudgetSelectProps } from '@/interfaces/IBudgetSelectProps';

export function BudgetSelect({
  budgetId,
  options = [],
  className = '',
}: IBudgetSelectProps) {
  const router = useRouter();

  const handleChange = (selectedBudgetId: SelectedValue) => {        
    // Updates the URL (e.g., /budget?filter=month) and triggers server re-fetch
    router.push(selectedBudgetId ? `/budget/${selectedBudgetId}` : '/budget', { scroll: false });
    //router.push(`${pathname}?${params.toString()}`, { scroll: false });
  };

  return (
    <>
    <select
      value={budgetId}
      onChange={(e) => handleChange(Number(e.target.value) as SelectedValue)}
      className={`relative z-20 inline-flex text-sm font-medium bg-transparent text-[#1c2434] pr-8 pl-2 py-1.5 outline-hidden appearance-none cursor-pointer ${className}`}
    >
      {options.map((option) => (
        <option key={option.budgetId} value={option.budgetId}>
          {option.budgetName}
        </option>
      ))}
    </select>
    {/* Custom Arrow Accent Icon */}
    <span className="absolute top-1/2 right-4 z-10 -translate-y-1/2 text-xs pointer-events-none text-[#64748b]">
      ▼
    </span>
    </>
  );
}
