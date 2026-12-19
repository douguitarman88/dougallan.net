"use client";

import React, { useMemo } from "react";
import { DataGrid, type GridColDef } from "@mui/x-data-grid";
import { BudgetItem } from '@/interfaces/IBudgetItem';
import { currencyFormatter, dateFormatter } from '@/utils/formatters/formatter';

interface BudgetCategoryGridProps {
  items: BudgetItem[];
  isRecurring: boolean;
}

const columns: GridColDef[] = [
  { field: "categoryName", headerName: "Category", width: 240 },
  { field: "plannedAmount", headerName: "Planned Amount", width: 240, valueFormatter: (value) =>
      value == null ? "" : currencyFormatter.format(Number(value)) },
  { field: "actualAmount", headerName: "Actual Amount", width: 240, valueFormatter: (value) =>
      value == null ? "" : currencyFormatter.format(Number(value)) },
  { field: "difference", headerName: "Difference", width: 240, valueFormatter: (value) =>
      value == null ? "" : currencyFormatter.format(Number(value)) }
];

export default function BudgetCategoryGrid({
  items,
  isRecurring,
}: BudgetCategoryGridProps) {

  const rows = useMemo(() => {
    return items
      .filter((item) => item.isRecurring === isRecurring)
      .map((item) => ({
        id: item.categoryId,
        categoryName: item.categoryName,
        plannedAmount: item.plannedAmount,
        actualAmount: item.actualAmount,
        difference: item.plannedAmount - item.actualAmount 
      }));
  }, [items, isRecurring]);
  
  return (
    <div style={{ width: "100%" }}>
      <DataGrid rows={rows} columns={columns} autoHeight />
    </div>
  );
}
