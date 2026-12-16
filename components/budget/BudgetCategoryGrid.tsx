"use client";

import React, { useMemo } from "react";
import { DataGrid, type GridColDef } from "@mui/x-data-grid";

interface BudgetItem {
  categoryid: number | string;
  categoryname: string;
  plannedamount: number;
  actualamount: number;
  isrecurring: boolean;
}

interface BudgetCategoryGridProps {
  items: BudgetItem[];
  isRecurring: boolean;
}

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

const columns: GridColDef[] = [
  { field: "categoryname", headerName: "Category", width: 240 },
  { field: "plannedamount", headerName: "Planned Amount", width: 240, valueFormatter: (value) =>
      value == null ? "" : currencyFormatter.format(Number(value)) },
  { field: "actualamount", headerName: "Actual Amount", width: 240, valueFormatter: (value) =>
      value == null ? "" : currencyFormatter.format(Number(value)) },
];

export default function BudgetCategoryGrid({
  items,
  isRecurring,
}: BudgetCategoryGridProps) {
  const rows = useMemo(() => {
    return items
      .filter((item) => item.isrecurring === isRecurring)
      .map((item) => ({
        id: item.categoryid,
        categoryname: item.categoryname,
        plannedamount: item.plannedamount,
        actualamount: item.actualamount,
      }));
  }, [items, isRecurring]);

  return (
    <div style={{ width: "100%" }}>
      <DataGrid rows={rows} columns={columns} autoHeight />
    </div>
  );
}
