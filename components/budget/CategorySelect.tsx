"use client";

import { useState } from "react";
import TextField from "@mui/material/TextField";
import MenuItem from "@mui/material/MenuItem";
import { CategorySelectOption } from "@/interfaces/ICategory";

interface CategorySelectProps {
  name?: string;
  label?: string;
  options: CategorySelectOption[];
  value?: string | number;
  onChange?: (value: string | number) => void;
  required?: boolean;
  disabled?: boolean;
}

export function CategorySelect({
  name = "categoryId",
  label = "Category",
  options,
  value,
  onChange,
  required = true,
  disabled = false,
}: CategorySelectProps) {
  const defaultOption = options[0]?.categoryId ?? "";
  const [internalValue, setInternalValue] = useState<string | number>(defaultOption);

  // Supports both controlled (value prop passed) and uncontrolled modes
  const selectedValue = value !== undefined ? value : internalValue;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    if (value === undefined) {
      setInternalValue(newValue);
    }
    onChange?.(newValue);
  };

  return (
    <TextField
      select
      name={name}
      label={label}
      value={selectedValue}
      onChange={handleChange}
      required={required}
      disabled={disabled}
      fullWidth
      size="small"
    >
      {options.map((option) => (
        <MenuItem key={option.categoryId} value={option.categoryId}>
          {option.categoryName}
        </MenuItem>
      ))}
    </TextField>
  );
}

// 'use client';

// import { useState } from 'react';
// import type { SelectedValue } from '@/interfaces/ISelectOption';
// import { ICategorySelectProps } from '@/interfaces/ICategorySelectProps';

// export function CategorySelect({
//   categoryId = 0,
//   options = [],
//   onChange,
//   name = 'categoryId',
//   className = '',
// }: ICategorySelectProps) {

//   const [internalValue, setInternalValue] = useState(categoryId);

//   // Use parent-controlled value if onChange is provided; otherwise use internal state
//   const currentValue = onChange ? categoryId : internalValue;
  
//   const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
//     const newValue = Number(e.target.value);
// console.log('Cat ID', newValue)
//     if (onChange) {
//       onChange(newValue);
//     } 
//     else {
//       setInternalValue(newValue);
//     }
//   };

//   return (
//     <>
//     <select
//       name={name}
//       value={currentValue}
//       onChange={handleChange}
//       className={`relative z-20 inline-flex text-sm font-medium bg-transparent text-[#1c2434] pr-8 pl-2 py-1.5 outline-hidden appearance-none cursor-pointer ${className}`}
//     >
//       {options.map((option) => (
//         <option key={option.categoryId} value={option.categoryId}>
//           {option.categoryName}
//         </option>
//       ))}
//     </select>
//     {/* Custom Arrow Accent Icon */}
//     <span className="absolute top-1/2 right-4 z-10 -translate-y-1/2 text-xs pointer-events-none text-[#64748b]">
//       ▼
//     </span>
//     </>
//   );
// }

// Info

// How to Use It

// • Quick testing in page.tsx: <CategorySelect options={categorySelectOptions} /> works right out of the box with no required props.
// • Inside a controlled React form:tsx
// <CategorySelect
//   categoryId={selectedCategory}
//   options={categorySelectOptions}
//   onChange={(id) => setSelectedCategory(id)}
// />
// Use code with caution.
// • Inside a Next.js Server Action <form>: Just pass name="categoryId" and formData.get("categoryId") will automatically receive the selected option's ID on submit.
// Are you building your form with React state (useState), React Hook Form, or a Next.js Server Action (<form action={...}>)? I can tailor CategorySelect to match your exact form setup.