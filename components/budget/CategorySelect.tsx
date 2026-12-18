'use client';

import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import type { SelectedValue } from '@/interfaces/ISelectOption';
import { ICategorySelectProps } from '@/interfaces/ICategorySelectProps';

export function CategorySelect({
  categoryId,
  options = [],
  className = '',
}: ICategorySelectProps) {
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
    <>
    <select
      value={categoryId}
      onChange={(e) => handleChange(e.target.value as SelectedValue)}
      className={`relative z-20 inline-flex text-sm font-medium bg-transparent text-[#1c2434] pr-8 pl-2 py-1.5 outline-hidden appearance-none cursor-pointer ${className}`}
    >
      {options.map((option) => (
        <option key={option.categoryId} value={option.categoryId}>
          {option.categoryName}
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
