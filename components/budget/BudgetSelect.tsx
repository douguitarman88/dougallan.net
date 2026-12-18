'use client';

import { useTransition } from 'react';
import { useRouter } from 'next/navigation';
import type { SelectedValue } from '@/interfaces/ISelectOption';
import { IBudgetSelectProps } from '@/interfaces/IBudgetSelectProps';

export function BudgetSelect({
  budgetId,
  options = [],
  className = '',
}: IBudgetSelectProps) {
  
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const handleChange = (selectedBudgetId: SelectedValue) => {        
    startTransition(() => {
      router.push(selectedBudgetId ? `/budget/${selectedBudgetId}` : '/budget', { scroll: false });
    });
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
    {isPending && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/30 backdrop-blur-[1px]">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-white border-t-blue-600 shadow-md" />
          <p className="mt-3 text-sm font-medium text-white">Loading budget...</p>
        </div>
      )}
    </>
  );
}
