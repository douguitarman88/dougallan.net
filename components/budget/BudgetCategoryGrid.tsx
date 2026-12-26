"use client";

import React, { useEffect, useMemo, useState } from "react";
import { DataGrid, type GridColDef } from "@mui/x-data-grid";
import { BudgetItem } from "@/interfaces/IBudgetItem";
import { currencyFormatter } from "@/utils/formatters/formatter";

interface BudgetCategoryGridProps {
  items: BudgetItem[];
  isRecurring: boolean;
  mobilePageSize?: number;
}

function useIsDesktop(minWidth = 768) {
  const [isDesktop, setIsDesktop] = useState<boolean | null>(null);

  useEffect(() => {
    const media = window.matchMedia(`(min-width: ${minWidth}px)`);
    setIsDesktop(media.matches);
    const listener = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    media.addEventListener("change", listener);
    return () => media.removeEventListener("change", listener);
  }, [minWidth]);

  return isDesktop;
}

const columns: GridColDef[] = [
  { field: "categoryName", headerName: "Category", minWidth: 140, flex: 1.3 },
  {
    field: "plannedAmount",
    headerName: "Planned",
    minWidth: 110,
    flex: 1,
    valueFormatter: (value) =>
      value == null ? "" : currencyFormatter.format(Number(value)),
  },
  {
    field: "actualAmount",
    headerName: "Actual",
    minWidth: 110,
    flex: 1,
    valueFormatter: (value) =>
      value == null ? "" : currencyFormatter.format(Number(value)),
  },
  {
    field: "difference",
    headerName: "Difference",
    minWidth: 110,
    flex: 1,
    valueFormatter: (value) =>
      value == null ? "" : currencyFormatter.format(Number(value)),
  },
];

export default function BudgetCategoryGrid({
  items,
  isRecurring,
  mobilePageSize = 5,
}: BudgetCategoryGridProps) {
  const [mobilePage, setMobilePage] = useState(0);
  const isDesktop = useIsDesktop(768);

  const rows = useMemo(() => {
    return items
      .filter((item) => item.isRecurring === isRecurring)
      .map((item) => {
        const planned = Number(item.plannedAmount || 0);
        const actual = Number(item.actualAmount || 0);
        return {
          id: item.categoryId,
          categoryName: item.categoryName,
          plannedAmount: planned,
          actualAmount: actual,
          difference: planned - actual,
        };
      });
  }, [items, isRecurring]);

  const totalMobilePages = Math.ceil(rows.length / mobilePageSize);
  const paginatedMobileRows = useMemo(() => {
    const start = mobilePage * mobilePageSize;
    return rows.slice(start, start + mobilePageSize);
  }, [rows, mobilePage, mobilePageSize]);

  if (rows.length === 0) {
    return (
      <p className="py-6 text-center text-sm text-[#64748b]">
        No categories found for this section.
      </p>
    );
  }

  // Wait until client viewport width is measured so DataGrid never renders at 0px
  if (isDesktop === null) return null;

  return (
    <div className="w-full">
      {!isDesktop ? (
        /* --- MOBILE VIEW: Stacked Category Cards (< 768px) --- */
        <div>
          <div className="space-y-3">
            {paginatedMobileRows.map((row) => {
              const percentUsed =
                row.plannedAmount > 0
                  ? Math.min((row.actualAmount / row.plannedAmount) * 100, 100)
                  : row.actualAmount > 0
                  ? 100
                  : 0;

              return (
                <div
                  key={row.id}
                  className="rounded-md border border-[#e2e8f0] bg-slate-50/70 p-3.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-[#1c2434]">
                      {row.categoryName}
                    </span>
                    <span
                      className={`text-xs font-bold ${
                        row.difference >= 0 ? "text-emerald-600" : "text-rose-600"
                      }`}
                    >
                      {row.difference >= 0 ? "Remaining: " : "Over: "}
                      {currencyFormatter.format(Math.abs(row.difference))}
                    </span>
                  </div>

                  <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
                    <div
                      className={`h-full rounded-full transition-all ${
                        row.difference >= 0 ? "bg-[#3c50e0]" : "bg-rose-200"
                      }`}
                      style={{ width: `${percentUsed}%` }}
                    />
                  </div>

                  <div className="mt-3 grid grid-cols-3 gap-2 border-t border-slate-200/80 pt-2.5 text-xs">
                    <div>
                      <span className="block text-[#64748b]">Planned</span>
                      <span className="font-semibold text-[#1c2434]">
                        {currencyFormatter.format(row.plannedAmount)}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[#64748b]">Actual</span>
                      <span className="font-semibold text-[#1c2434]">
                        {currencyFormatter.format(row.actualAmount)}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="block text-[#64748b]">Difference</span>
                      <span
                        className={`font-bold ${
                          row.difference >= 0
                            ? "text-emerald-600"
                            : "text-rose-600"
                        }`}
                      >
                        {row.difference > 0 ? "+" : ""}
                        {currencyFormatter.format(row.difference)}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {totalMobilePages > 1 && (
            <div className="mt-4 flex items-center justify-between border-t border-[#e2e8f0] pt-3 text-xs text-[#64748b]">
              <span>
                Page <strong>{mobilePage + 1}</strong> of{" "}
                <strong>{totalMobilePages}</strong> ({rows.length} items)
              </span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setMobilePage((p) => Math.max(0, p - 1))}
                  disabled={mobilePage === 0}
                  className="rounded border border-[#e2e8f0] bg-white px-3 py-1.5 font-medium text-[#1c2434] hover:bg-slate-50 disabled:opacity-40"
                >
                  Prev
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setMobilePage((p) => Math.min(totalMobilePages - 1, p + 1))
                  }
                  disabled={mobilePage >= totalMobilePages - 1}
                  className="rounded border border-[#e2e8f0] bg-white px-3 py-1.5 font-medium text-[#1c2434] hover:bg-slate-50 disabled:opacity-40"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        /* --- DESKTOP VIEW: MUI DataGrid (>= 768px) --- */
        <div className="w-full">
          <DataGrid
            rows={rows}
            columns={columns}
            autoHeight
            disableRowSelectionOnClick
            hideFooter={rows.length <= 10}
          />
        </div>
      )}
    </div>
  );
}
