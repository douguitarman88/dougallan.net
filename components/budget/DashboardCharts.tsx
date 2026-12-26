"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { DataGrid, type GridColDef } from "@mui/x-data-grid";
import type { IDashboardChartsProps } from "@/interfaces/IDashboardChartsProps";
import BudgetCategoryGrid from "./BudgetCategoryGrid";
import { currencyFormatter, dateFormatter } from "@/utils/formatters/formatter";
import { AddTransactionDrawer } from "@/components/budget/forms/transaction/add-transaction-drawer";

const COLORS = ["#3c50e0", "#80caee", "#f2994a", "#1c2434"];
const TX_MOBILE_PAGE_SIZE = 5;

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

export default function DashboardCharts({
  budget,
  budgetCategoryAmounts,
  budgetRecurringIncome,
  transactions,
  categorySelectOptions,
}: IDashboardChartsProps) {
  const isDesktop = useIsDesktop(768);
  const [txMobilePage, setTxMobilePage] = useState(0);

  // Reset mobile page to 0 if transactions list shrinks
  useEffect(() => {
    setTxMobilePage(0);
  }, [transactions.length]);

  const totalTxMobilePages = Math.ceil(
    transactions.length / TX_MOBILE_PAGE_SIZE
  );

  const paginatedMobileTransactions = useMemo(() => {
    const start = txMobilePage * TX_MOBILE_PAGE_SIZE;
    return transactions.slice(start, start + TX_MOBILE_PAGE_SIZE);
  }, [transactions, txMobilePage]);

  // Totals for KPI Row & Charts
  const expensePlanned = budgetCategoryAmounts.reduce(
    (sum, item) => sum + (item.plannedAmount || 0),
    0
  );
  const expenseActual = budgetCategoryAmounts.reduce(
    (sum, item) => sum + (item.actualAmount || 0),
    0
  );
  const expenseOneTime = budgetCategoryAmounts.reduce(
    (sum, item) => sum + (item.onetimeAmount || 0),
    0
  );

  const incomePlanned = budgetRecurringIncome.reduce(
    (sum, item) => sum + (item.plannedAmount || 0),
    0
  );
  const incomeActual = budgetRecurringIncome.reduce(
    (sum, item) => sum + (item.actualAmount || 0),
    0
  );
  const incomeOneTime = budgetRecurringIncome.reduce(
    (sum, item) => sum + (item.onetimeAmount || 0),
    0
  );

  const startBalance = Number(budget?.startBalance || 0);
  const endBalance = Number(budget?.endBalance || 0);
  const netDifference = endBalance - startBalance;

  // Chart Datasets
  const budgetData = [
    {
      name: "Current Period",
      startBalance,
      endBalance,
      difference: Number(budget?.startBalance) - Number(budget?.endBalance),
    },
  ];

  const budgetDataExpenses = [
    { name: "Recurring Expenses", value: expensePlanned },
    { name: "Actual Expenses", value: expenseActual },
    { name: "Daily Expenses", value: expenseOneTime },
  ];

  const budgetDataIncome = [
    { name: "Income Planned", value: incomePlanned },
    { name: "Income Actual", value: incomeActual },
    { name: "Income One Time", value: incomeOneTime },
  ];

  const columnsTransactions: GridColDef[] = [
    {
      field: "transactionDate",
      headerName: "Date",
      minWidth: 130,
      flex: 0.8,
      valueGetter: (value) => (value ? new Date(value) : null),
      valueFormatter: (value: Date | null) =>
        value == null ? "" : dateFormatter.format(value),
    },
    {
      field: "transactionDescription",
      headerName: "Description",
      minWidth: 180,
      flex: 1.5,
    },
    {
      field: "categoryName",
      headerName: "Category",
      minWidth: 140,
      flex: 1,
    },
    {
      field: "amount",
      headerName: "Amount",
      minWidth: 120,
      flex: 0.8,
      valueFormatter: (value: number | null) =>
        value == null ? "" : currencyFormatter.format(value),
    },
    {
      field: "isRecurring",
      headerName: "Recurring",
      minWidth: 100,
      flex: 0.6,
      valueFormatter: (value: boolean) => (value ? "Yes" : "No"),
    },
  ];

  return (
    <div className="space-y-6">
      {/* =========================================================
          1. RESPONSIVE KPI SUMMARY ROW
         ========================================================= */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4 md:gap-6">
        <div className="rounded-sm border border-[#e2e8f0] bg-white p-5 shadow-xs">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#64748b]">
            Start Balance
          </span>
          <p className="mt-2 text-2xl font-bold text-[#1c2434]">
            {currencyFormatter.format(startBalance)}
          </p>
          <p className="mt-1 text-xs text-[#64748b]">Opening period balance</p>
        </div>

        <div className="rounded-sm border border-[#e2e8f0] bg-white p-5 shadow-xs">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#64748b]">
            Income (Actual)
          </span>
          <p className="mt-2 text-2xl font-bold text-emerald-600">
            {currencyFormatter.format(incomeActual)}
          </p>
          <p className="mt-1 text-xs text-[#64748b]">
            Planned: {currencyFormatter.format(incomePlanned)}
          </p>
        </div>

        <div className="rounded-sm border border-[#e2e8f0] bg-white p-5 shadow-xs">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#64748b]">
            Expenses (Actual)
          </span>
          <p className="mt-2 text-2xl font-bold text-rose-600">
            {currencyFormatter.format(expenseActual)}
          </p>
          <p className="mt-1 text-xs text-[#64748b]">
            Planned: {currencyFormatter.format(expensePlanned)}
          </p>
        </div>

        <div className="rounded-sm border border-[#e2e8f0] bg-white p-5 shadow-xs">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#64748b]">
            End Balance
          </span>
          <p className="mt-2 text-2xl font-bold text-[#3c50e0]">
            {currencyFormatter.format(endBalance)}
          </p>
          <p
            className={`mt-1 text-xs font-medium ${
              netDifference >= 0 ? "text-emerald-600" : "text-rose-600"
            }`}
          >
            {netDifference >= 0 ? "+" : ""}
            {currencyFormatter.format(netDifference)} net change
          </p>
        </div>
      </div>

      {/* =========================================================
          2. BALANCE OVERVIEW BAR CHART
         ========================================================= */}
      <div className="rounded-sm border border-[#e2e8f0] bg-white p-4 sm:p-6 shadow-xs">
        <div className="mb-4">
          <h2 className="text-base sm:text-lg font-bold text-[#1c2434]">
            Balance Overview
          </h2>
          <p className="text-xs text-[#64748b]">
            Start balance, end balance, and net difference
          </p>
        </div>
        <div className="h-72 sm:h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={budgetData}
              margin={{ top: 10, right: 10, left: -15, bottom: 0 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#f1f5f9"
                vertical={false}
              />
              <XAxis
                dataKey="name"
                stroke="#64748b"
                tickLine={false}
                fontSize={12}
              />
              <YAxis
                stroke="#64748b"
                tickLine={false}
                axisLine={false}
                fontSize={12}
              />
              <Tooltip
                formatter={(value) =>
                    value != null ? currencyFormatter.format(Number(value)) : ""
                }
                contentStyle={{
                  backgroundColor: "#1c2434",
                  borderRadius: "4px",
                  border: "none",
                  color: "#fff",
                }}
                labelStyle={{ color: "#fff", fontWeight: "bold" }}
              />
              <Legend
                iconType="circle"
                wrapperStyle={{ paddingTop: "15px", fontSize: "13px" }}
              />
              <Bar
                dataKey="startBalance"
                name="Start Balance"
                fill="#3c50e0"
                maxBarSize={48}
              />
              <Bar
                dataKey="endBalance"
                name="End Balance"
                fill="#80caee"
                maxBarSize={48}
              />
              <Bar
                dataKey="difference"
                name="Difference"
                fill="#F46524"
                maxBarSize={48}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* =========================================================
          3. INCOME & EXPENSE PIE CHARTS
         ========================================================= */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-sm border border-[#e2e8f0] bg-white p-4 sm:p-6 shadow-xs lg:col-span-6">
          <h3 className="text-lg font-bold text-[#1c2434] mb-1">Income</h3>
          <p className="text-xs text-[#64748b] mb-4">Income by type</p>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={budgetDataIncome}
                  cx="50%"
                  cy="45%"
                  innerRadius={55}
                  outerRadius={80}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {budgetDataIncome.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value) =>
                        value != null ? currencyFormatter.format(Number(value)) : ""
                    }
                />
                <Legend
                  iconType="circle"
                  layout="horizontal"
                  align="center"
                  verticalAlign="bottom"
                  wrapperStyle={{ fontSize: "12px" }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-sm border border-[#e2e8f0] bg-white p-4 sm:p-6 shadow-xs lg:col-span-6">
          <h3 className="text-lg font-bold text-[#1c2434] mb-1">Expense</h3>
          <p className="text-xs text-[#64748b] mb-4">
            Expenses split by expense type
          </p>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={budgetDataExpenses}
                  cx="50%"
                  cy="45%"
                  outerRadius={80}
                  labelLine={false}
                  dataKey="value"
                >
                  {budgetDataExpenses.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip
                    formatter={(value) =>
                        value != null ? currencyFormatter.format(Number(value)) : ""
                    }
                />
                <Legend
                  iconType="circle"
                  layout="horizontal"
                  align="center"
                  verticalAlign="bottom"
                  wrapperStyle={{ fontSize: "12px" }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* =========================================================
          4. BUDGET CATEGORY GRIDS (EXPENSES & INCOME)
         ========================================================= */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-sm border border-[#e2e8f0] bg-white p-4 sm:p-6 shadow-xs lg:col-span-6">
          {/* <h2 className="mb-3 text-base sm:text-lg font-bold text-[#1c2434] bg-red-200 p-2 rounded">
            Recurring Expense
          </h2> */}
          <div className="bg-red-200 mb-4 p-2 rounded">
            <h2 className="text-lg font-bold text-[#1c2434]">Recurring Expense</h2>
            <p className="text-xs text-[#64748b]">
              Recent activity for this budget period
            </p>
          </div>
          <BudgetCategoryGrid
            items={budgetCategoryAmounts}
            isRecurring={true}
          />
        </div>
        <div className="rounded-sm border border-[#e2e8f0] bg-white p-4 sm:p-6 shadow-xs lg:col-span-6">
          {/* <h2 className="mb-3 text-base sm:text-lg font-bold text-[#1c2434] bg-red-200 p-2 rounded">
            Daily Expense (Totals of everyday expenses)
          </h2> */}
          <div className="bg-red-200 mb-4 p-2 rounded">
            <h2 className="text-lg font-bold text-[#1c2434]">Daily Expense</h2>
            <p className="text-xs text-[#64748b]">
              Totals of everyday expenses
            </p>
          </div>
          <BudgetCategoryGrid
            items={budgetCategoryAmounts}
            isRecurring={false}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-sm border border-[#e2e8f0] bg-white p-4 sm:p-6 shadow-xs lg:col-span-6">
          {/* <h2 className="mb-3 text-base sm:text-lg font-bold text-[#1c2434] bg-blue-200 p-2 rounded">
            Recurring Income
          </h2> */}
          <div className="bg-blue-200 mb-4 p-2 rounded">
            <h2 className="text-lg font-bold text-[#1c2434]">Recurring Income</h2>
            <p className="text-xs text-[#64748b]">
              Pay Checks, etc.
            </p>
          </div>
          <BudgetCategoryGrid
            items={budgetRecurringIncome}
            isRecurring={true}
          />
        </div>
        <div className="rounded-sm border border-[#e2e8f0] bg-white p-4 sm:p-6 shadow-xs lg:col-span-6">
          {/* <h2 className="mb-3 text-base sm:text-lg font-bold text-[#1c2434] bg-blue-200 p-2 rounded">
            Other Income (Leanne weddings, etc)
          </h2> */}
          <div className="bg-blue-200 mb-4 p-2 rounded">
            <h2 className="text-lg font-bold text-[#1c2434]">Other Income</h2>
            <p className="text-xs text-[#64748b]">
              Leanne weddings, gigs, etc
            </p>
          </div>
          <BudgetCategoryGrid
            items={budgetRecurringIncome}
            isRecurring={false}
          />
        </div>
      </div>

      {/* =========================================================
          5. TRANSACTIONS: CARDS ON MOBILE, MUI DATAGRID ON DESKTOP
         ========================================================= */}
      <div className="rounded-sm border border-[#e2e8f0] bg-white p-4 sm:p-6 shadow-xs">
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-bold text-[#1c2434]">Transactions</h2>
            <p className="text-xs text-[#64748b]">
              Recent activity for this budget period
            </p>
          </div>
          <div className="w-full sm:w-auto">
            <AddTransactionDrawer
              budgetId={budget.budgetId}
              categoryOptions={categorySelectOptions}
            />
          </div>
        </div>

        {isDesktop === null ? null : !isDesktop ? (
          /* --- MOBILE VIEW: Stacked Cards with Pagination (< 768px) --- */
          <div>
            {transactions.length === 0 ? (
              <p className="py-6 text-center text-sm text-[#64748b]">
                No transactions recorded yet.
              </p>
            ) : (
              <>
                <div className="space-y-3">
                  {paginatedMobileTransactions.map((tx: any, index: number) => (
                    <div
                      key={tx.id || tx.transactionId || index}
                      className="rounded-md border border-[#e2e8f0] bg-slate-50/70 p-4"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="font-semibold text-[#1c2434] leading-snug">
                          {tx.transactionDescription || "Untitled Transaction"}
                        </span>
                        <span className="shrink-0 font-bold text-[#1c2434]">
                          {tx.amount != null
                            ? currencyFormatter.format(tx.amount)
                            : "$0.00"}
                        </span>
                      </div>

                      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#64748b]">
                        <div className="flex items-center gap-2">
                          <span className="rounded-full bg-[#3c50e0]/10 px-2.5 py-0.5 font-medium text-[#3c50e0]">
                            {tx.categoryName || "Uncategorized"}
                          </span>
                          {tx.isRecurring && (
                            <span className="rounded-full bg-amber-100 px-2 py-0.5 font-medium text-amber-800">
                              Recurring
                            </span>
                          )}
                        </div>
                        <span>
                          {tx.transactionDate
                            ? dateFormatter.format(new Date(tx.transactionDate))
                            : ""}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {totalTxMobilePages > 1 && (
                  <div className="mt-4 flex items-center justify-between border-t border-[#e2e8f0] pt-3 text-xs text-[#64748b]">
                    <span>
                      Page <strong>{txMobilePage + 1}</strong> of{" "}
                      <strong>{totalTxMobilePages}</strong> ({transactions.length}{" "}
                      items)
                    </span>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setTxMobilePage((p) => Math.max(0, p - 1))
                        }
                        disabled={txMobilePage === 0}
                        className="rounded border border-[#e2e8f0] bg-white px-3 py-1.5 font-medium text-[#1c2434] hover:bg-slate-50 disabled:opacity-40"
                      >
                        Prev
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setTxMobilePage((p) =>
                            Math.min(totalTxMobilePages - 1, p + 1)
                          )
                        }
                        disabled={txMobilePage >= totalTxMobilePages - 1}
                        className="rounded border border-[#e2e8f0] bg-white px-3 py-1.5 font-medium text-[#1c2434] hover:bg-slate-50 disabled:opacity-40"
                      >
                        Next
                      </button>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        ) : (
          /* --- DESKTOP VIEW: MUI DataGrid (>= 768px) --- */
          <div className="w-full">
            <DataGrid
              rows={transactions}
              columns={columnsTransactions}
              initialState={{
                pagination: { paginationModel: { pageSize: 10 } },
              }}
              pageSizeOptions={[5, 10, 25]}
              disableRowSelectionOnClick
              autoHeight
            />
          </div>
        )}
      </div>
    </div>
  );
}
