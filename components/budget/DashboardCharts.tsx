"use client";

import React, { useState, useEffect } from "react";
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
  Cell
} from "recharts";
import { DataGrid, type GridColDef } from '@mui/x-data-grid';

import { Transaction } from '@/interfaces/ITransaction';
import { Budget } from '@/interfaces/IBudget';
import { BudgetCategoryAmount } from '@/interfaces/IBudgetCategoryAmount';
import { BudgetRecurringIncome } from '@/interfaces/IBudgetRecurringIncome';
import { RecurringExpense } from '@/interfaces/IRecurringExpense';
import { RecurringIncome } from '@/interfaces/IRecurringIncome';

import BudgetCategoryGrid from "./BudgetCategoryGrid";

import { currencyFormatter, dateFormatter } from '@/utils/formatters/formatter';

interface DashboardChartsProps {
  budget: Budget;
  budgetCategoryAmounts: BudgetCategoryAmount[];
  budgetRecurringIncome: BudgetRecurringIncome[];
  transactions: Transaction[];
}

const datasets = {
  "7days": {
    mainSales: [
      { name: "Mon", revenue: 1200, profit: 800 },
      { name: "Tue", revenue: 900, profit: 400 },
      { name: "Wed", revenue: 1600, profit: 1100 },
      { name: "Thu", revenue: 2100, profit: 1500 },
      { name: "Fri", revenue: 1800, profit: 1200 },
      { name: "Sat", revenue: 2400, profit: 1900 },
      { name: "Sun", revenue: 3100, profit: 2400 },
    ],
    traffic: [
      { name: "Desktop", value: 120 },
      { name: "Mobile", value: 290 },
      { name: "Tablet", value: 40 },
    ],
    categories: [
      { name: "Electronics", value: 150 },
      { name: "Clothing", value: 250 },
      { name: "Appliances", value: 80 },
      { name: "Accessories", value: 120 },
    ]
  },
  "month": {
    mainSales: [
      { name: "Week 1", revenue: 6200, profit: 3400 },
      { name: "Week 2", revenue: 7800, profit: 4100 },
      { name: "Week 3", revenue: 9100, profit: 5800 },
      { name: "Week 4", revenue: 11200, profit: 7200 },
    ],
    traffic: [
      { name: "Desktop", value: 850 },
      { name: "Mobile", value: 1420 },
      { name: "Tablet", value: 210 },
    ],
    categories: [
      { name: "Electronics", value: 900 },
      { name: "Clothing", value: 1200 },
      { name: "Appliances", value: 450 },
      { name: "Accessories", value: 600 },
    ]
  },
  "year": {
    mainSales: [
      { name: "Q1", revenue: 34000, profit: 18900 },
      { name: "Q2", revenue: 45000, profit: 22100 },
      { name: "Q3", revenue: 52000, profit: 31000 },
      { name: "Q4", revenue: 68000, profit: 43000 },
    ],
    traffic: [
      { name: "Desktop", value: 5400 },
      { name: "Mobile", value: 8900 },
      { name: "Tablet", value: 1200 },
    ],
    categories: [
      { name: "Electronics", value: 6200 },
      { name: "Clothing", value: 4100 },
      { name: "Appliances", value: 2900 },
      { name: "Accessories", value: 1800 },
    ]
  }
};

const COLORS = ["#3c50e0", "#80caee", "#f2994a", "#1c2434"];
type FilterType = "7days" | "month" | "year";

export default function DashboardCharts({ 
  budget, 
  budgetCategoryAmounts, 
  budgetRecurringIncome,
  transactions
}: DashboardChartsProps) {
  const [hasMounted, setHasMounted] = useState(false);
  // Track selected dropdown period state
  const [timeFilter, setTimeFilter] = useState<FilterType>("month");

const rowsRecurringExp: RecurringExpense[] = [];
const rowsDailyExp: RecurringExpense[] = [];
const rowsRecurringInc: RecurringIncome[] = [];
const rowsOtherInc: RecurringIncome[] = [];

const columns: GridColDef[] = [
  //{ field: 'transactionId', headerName: 'id', visible: false },
  { field: 'transactionDate', headerName: 'Transaction Date', width: 240, valueGetter: (value) => (value ? new Date(value) : null),
    valueFormatter: (value: Date | null) =>
      value == null ? '' : dateFormatter.format(value) },
  { field: 'amount', headerName: 'Amount', width: 240, valueFormatter: (value: number | null) =>
      value == null ? '' : currencyFormatter.format(value) },
  { field: 'transactionDescription', headerName: 'Description', width: 240 },
  { field: 'categoryName', headerName: 'Category', width: 240 }
];

// Recurring Expenses
for (const bca of budgetCategoryAmounts) {

  if (bca.isRecurring === true) {
    rowsRecurringExp.push({
      id: bca.categoryId,
      categoryName: bca.categoryName,
      plannedAmount: bca.plannedAmount,
      actualAmount: bca.actualAmount
    });
  }
}

const columnsRecurringExp: GridColDef[] = [
  //{ field: 'id', headerName: 'id', width: 180 },
  { field: 'categoryName', headerName: 'Category', width: 240 },
  { field: 'plannedAmount', headerName: 'Amount', width: 240 },
  { field: 'actualAmount', headerName: 'Amount', width: 240 }
];
// END: Recurring Expenses

// Daily Expenses
for (const bca of budgetCategoryAmounts) {

  if (bca.isRecurring === false) {
    rowsDailyExp.push({
      id: bca.categoryId,
      categoryName: bca.categoryName,
      plannedAmount: bca.plannedAmount,
      actualAmount: bca.actualAmount
    });
  }
}

const columnsDailyExp: GridColDef[] = [
  //{ field: 'id', headerName: 'id', width: 180 },
  { field: 'categoryname', headerName: 'Category', width: 240 },
  { field: 'plannedamount', headerName: 'Amount', width: 240 },
  { field: 'actualamount', headerName: 'Amount', width: 240 }
];
// END: Daily Expenses

// Recurring Income
for (const bca of budgetRecurringIncome) {

  if (bca.isRecurring === true) {
    rowsRecurringInc.push({
      id: bca.categoryId,
      categoryName: bca.categoryName,
      plannedAmount: bca.plannedAmount,
      actualAmount: bca.actualAmount
    });
  }
}

const columnsRecurringInc: GridColDef[] = [
  //{ field: 'id', headerName: 'id', width: 180 },
  { field: 'categoryname', headerName: 'Category', width: 240 },
  { field: 'plannedamount', headerName: 'Amount', width: 240 },
  { field: 'actualamount', headerName: 'Amount', width: 240 }
];
// END: Recurring Income

// Other Income
for (const bca of budgetRecurringIncome) {

  if (bca.isRecurring === false) {
    rowsOtherInc.push({
      id: bca.categoryId,
      categoryName: bca.categoryName,
      plannedAmount: bca.plannedAmount,
      actualAmount: bca.actualAmount
    });
  }
}

const columnsOtherInc: GridColDef[] = [
  // { field: 'id', headerName: 'id', width: 180 },
  { field: 'categoryname', headerName: 'Category', width: 240 },
  { field: 'plannedamount', headerName: 'Amount', width: 240 },
  { field: 'actualamount', headerName: 'Amount', width: 240 }
];
// END: Other Income

// END NEW

const expensePlanned = budgetCategoryAmounts.reduce((sum, item) => sum + (item.plannedAmount || 0), 0);
const expenseActual = budgetCategoryAmounts.reduce((sum, item) => sum + (item.actualAmount || 0), 0);
const expenseOneTime = budgetCategoryAmounts.reduce((sum, item) => sum + (item.onetimeAmount || 0), 0);
console.log('Expense Planned', expensePlanned)
console.log('Expense Actual', expenseActual)
console.log('Expense One Time', expenseOneTime)
console.log(budgetCategoryAmounts)

const incomePlanned = budgetRecurringIncome.reduce((sum, item) => sum + (item.plannedAmount || 0), 0);
const incomeActual = budgetRecurringIncome.reduce((sum, item) => sum + (item.actualAmount || 0), 0);
const incomeOneTime = budgetRecurringIncome.reduce((sum, item) => sum + (item.onetimeAmount || 0), 0);
console.log('Income Planned', incomePlanned)
console.log('Income Actual', incomeActual)
console.log('Income One Time', incomeOneTime)
//console.log(budgetRecurringIncome)

const budgetData = {
  mainSales: [
      { name: "", startBalance: budget?.startBalance, endBalance: budget?.endBalance, difference: (Number(budget?.startBalance) - Number(budget?.endBalance)) }
    ]
};
const budgetDataExpenses = {
  expenses: [
    { name: "Expense Planned", value: budgetCategoryAmounts?.reduce((sum, item) => sum + (item.plannedAmount || 0), 0) },
    { name: "Expense Actual", value: budgetCategoryAmounts?.reduce((sum, item) => sum + (item.actualAmount || 0), 0) },
    { name: "Expense One Time", value: budgetCategoryAmounts?.reduce((sum, item) => sum + (item.onetimeAmount || 0), 0) }
    ]
}
const budgetDataIncome = {
  income: [
    { name: "Income Planned", value: budgetRecurringIncome?.reduce((sum, item) => sum + (item.plannedAmount || 0), 0) },
    { name: "Income Actual", value: budgetRecurringIncome?.reduce((sum, item) => sum + (item.actualAmount || 0), 0) },
    { name: "Income One Time", value: budgetRecurringIncome?.reduce((sum, item) => sum + (item.onetimeAmount || 0), 0) }
    ]
}

  useEffect(() => {
    setHasMounted(true);
  }, []);

  if (!hasMounted) {
    return (
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 animate-pulse">
        <div className="col-span-1 h-80 rounded-sm bg-white lg:col-span-12"></div>
      </div>
    );
  }

  // Bind active dynamic data based on current state hook
  const activeData = datasets[timeFilter];

  return (
    <div className="space-y-6">
      
      {/* --- TIMELINE SELECTOR SUB-HEADER CARD --- */}
      <div className="flex items-center justify-between rounded-sm border border-[#e2e8f0] bg-white px-6 py-4 shadow-xs">
        <div>
          <h2 className="text-sm font-semibold text-[#1c2434]">Analytics Scope</h2>
          <p className="text-xs text-[#64748b]">Filter data layers application-wide</p>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={budgetData.mainSales}
                margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                <XAxis dataKey="name" stroke="#64748b" tickLine={false} fontSize={12} />
                <YAxis stroke="#64748b" tickLine={false} axisLine={false} fontSize={12} />
                <Tooltip 
                  contentStyle={{ backgroundColor: "#1c2434", borderRadius: "4px", border: "none" }}
                  labelStyle={{ color: "#fff", fontWeight: "bold" }}
                />
                <Legend iconType="circle" wrapperStyle={{ paddingTop: "15px", fontSize: "14px" }} />
                <Bar dataKey="startBalance" name="Start Balance" fill="#3c50e0" maxBarSize={40} />
                <Bar dataKey="endBalance" name="End Balance" fill="#80caee" maxBarSize={40} />
                <Bar dataKey="difference" name="Difference" fill="#F46524" maxBarSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>   
        
        {/* TailAdmin Premium Native Styled Dropdown */}
        <div className="relative z-20 inline-block bg-[#f1f5f9] rounded-md px-2 py-1 border border-[#e2e8f0]">
          <select
            value={timeFilter}
            onChange={(e) => setTimeFilter(e.target.value as FilterType)}
            className="relative z-20 inline-flex text-sm font-medium bg-transparent text-[#1c2434] pr-8 pl-2 py-1.5 outline-hidden appearance-none cursor-pointer"
          >
            <option value="7days">Last 7 Days</option>
            <option value="month">Last Month</option>
            <option value="year">This Year</option>
          </select>
          {/* Custom Arrow Accent Icon */}
          <span className="absolute top-1/2 right-4 z-10 -translate-y-1/2 text-xs pointer-events-none text-[#64748b]">
            ▼
          </span>
        </div>
      </div>

      {/* MINE */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        
        {/* DONUT GRAPH */}
        <div className="col-span-1 rounded-sm border border-[#e2e8f0] bg-white p-6 shadow-xs lg:col-span-6">
          <h3 className="text-lg font-bold text-[#1c2434] mb-1">Income</h3>
          <p className="text-xs text-[#64748b] mb-4">Income by type</p>
          
          <div className="h-64 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={budgetDataIncome.income}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={85}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {budgetDataIncome.income.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend iconType="circle" layout="vertical" align="right" verticalAlign="middle" />
              </PieChart>
              {/* <PieChart series={[{ budgetDataIncome, innerRadius: 80 }]} {...size}>
      <PieCenterLabel>Center label</PieCenterLabel>
    </PieChart> */}
            </ResponsiveContainer>
          </div>
        </div>

        {/* STANDARD PIE GRAPH */}
        <div className="col-span-1 rounded-sm border border-[#e2e8f0] bg-white p-6 shadow-xs lg:col-span-6">
          <h3 className="text-lg font-bold text-[#1c2434] mb-1">Expense</h3>
          <p className="text-xs text-[#64748b] mb-4">Expenses split by expense type</p>
          
          <div className="h-64 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={budgetDataExpenses.expenses}
                  cx="50%"
                  cy="50%"
                  outerRadius={85}
                  labelLine={false}
                  dataKey="value"
                >
                  {budgetDataExpenses.expenses.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend iconType="circle" layout="vertical" align="right" verticalAlign="middle" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="col-span-1 rounded-sm border border-[#e2e8f0] bg-white p-6 shadow-xs lg:col-span-6">
          <h2>Recurring Expense</h2>
          {/* <DataGrid rows={rowsRecurringExp} columns={columnsRecurringExp} /> */}
          <BudgetCategoryGrid items={budgetCategoryAmounts} isRecurring={true} /> {/* Recurring Expenses */}
        </div>
        <div className="col-span-1 rounded-sm border border-[#e2e8f0] bg-white p-6 shadow-xs lg:col-span-6">
          <h2>Daily Expense</h2>
          {/* <DataGrid rows={rowsDailyExp} columns={columnsDailyExp} /> */}
          <BudgetCategoryGrid items={budgetCategoryAmounts} isRecurring={false} /> {/* Daily Expenses */}
        </div>
      </div>

      {/* <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="col-span-1 rounded-sm border border-[#e2e8f0] bg-white p-6 shadow-xs lg:col-span-12">
          <h2>Recurring Expense</h2>
          <DataGrid rows={rowsRecurringExp} columns={columnsRecurringExp} />
        </div>          
      </div>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-6">
        <div className="col-span-1 rounded-sm border border-[#e2e8f0] bg-white p-6 shadow-xs lg:col-span-12">
          <h2>Daily Expense</h2>
          <DataGrid rows={rowsDailyExp} columns={columnsDailyExp} />
        </div>          
      </div> */}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="col-span-1 rounded-sm border border-[#e2e8f0] bg-white p-6 shadow-xs lg:col-span-6">
          <h2>Recurring Income</h2>
          {/* <DataGrid rows={rowsRecurringInc} columns={columnsRecurringInc} /> */}
          <BudgetCategoryGrid items={budgetRecurringIncome} isRecurring={true} /> {/* Recurring Income */}
        </div>
        <div className="col-span-1 rounded-sm border border-[#e2e8f0] bg-white p-6 shadow-xs lg:col-span-6">
          <h2>Other Income (Leanne weddings, etc)</h2>
          {/* <DataGrid rows={rowsOtherInc} columns={columnsOtherInc} /> */}
          <BudgetCategoryGrid items={budgetRecurringIncome} isRecurring={false} /> {/* Other Income */}
        </div>
      </div>
      
      {/* <div className="grid grid-cols-1 gap-6 lg:grid-cols-6">
        <div className="col-span-1 rounded-sm border border-[#e2e8f0] bg-white p-6 shadow-xs lg:col-span-12">
          <h2>Recurring Income</h2>
          <DataGrid rows={rowsRecurringInc} columns={columnsRecurringInc} />
        </div>          
      </div>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-6">
        <div className="col-span-1 rounded-sm border border-[#e2e8f0] bg-white p-6 shadow-xs lg:col-span-12">
          <h2>Other Income (Leanne weddings, etc)</h2>
          <DataGrid rows={rowsOtherInc} columns={columnsOtherInc} />
        </div>          
      </div> */}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* NEW TRANSACTIONS: Data Grid MUI */}
        <div className="col-span-1 rounded-sm border border-[#e2e8f0] bg-white p-6 shadow-xs lg:col-span-12">
          <h2>Transactions</h2>
          <DataGrid rows={transactions} columns={columns} />
        </div>          
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* STANDARD PIE GRAPH */}
        <div className="col-span-1 rounded-sm border border-[#e2e8f0] bg-white p-6 shadow-xs lg:col-span-6">
          <h3 className="text-lg font-bold text-[#1c2434] mb-1">Daily Expenses</h3>
          <p className="text-xs text-[#64748b] mb-4">Daily Expenses</p>
          
          <div className="h-64 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={budgetDataExpenses.expenses}
                  cx="50%"
                  cy="50%"
                  outerRadius={85}
                  labelLine={false}
                  dataKey="value"
                >
                  {budgetDataExpenses.expenses.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend iconType="circle" layout="vertical" align="right" verticalAlign="middle" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
      
      {/* END MINE */}

      {/* --- BAR GRAPH ROW --- */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="col-span-1 rounded-sm border border-[#e2e8f0] bg-white p-6 shadow-xs lg:col-span-12">
          <div className="mb-4">
            <h3 className="text-xl font-bold text-[#1c2434]">Profit & Revenue</h3>
            <p className="text-xs text-[#64748b]">Showing metrics relative to filters</p>
          </div>
          
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={activeData.mainSales}
                margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                <XAxis dataKey="name" stroke="#64748b" tickLine={false} fontSize={12} />
                <YAxis stroke="#64748b" tickLine={false} axisLine={false} fontSize={12} />
                <Tooltip 
                  contentStyle={{ backgroundColor: "#1c2434", borderRadius: "4px", border: "none" }}
                  labelStyle={{ color: "#fff", fontWeight: "bold" }}
                />
                <Legend iconType="circle" wrapperStyle={{ paddingTop: "15px", fontSize: "14px" }} />
                <Bar dataKey="revenue" name="Total Revenue" fill="#3c50e0" maxBarSize={40} />
                <Bar dataKey="profit" name="Net Profit" fill="#80caee" maxBarSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* --- DONUT & PIE GRID SPLIT ROW --- */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        
        {/* DONUT GRAPH */}
        <div className="col-span-1 rounded-sm border border-[#e2e8f0] bg-white p-6 shadow-xs lg:col-span-6">
          <h3 className="text-lg font-bold text-[#1c2434] mb-1">Traffic Channels</h3>
          <p className="text-xs text-[#64748b] mb-4">Device classification shares</p>
          
          <div className="h-64 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={activeData.traffic}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={85}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {activeData.traffic.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend iconType="circle" layout="vertical" align="right" verticalAlign="middle" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* STANDARD PIE GRAPH */}
        <div className="col-span-1 rounded-sm border border-[#e2e8f0] bg-white p-6 shadow-xs lg:col-span-6">
          <h3 className="text-lg font-bold text-[#1c2434] mb-1">Category Distribution</h3>
          <p className="text-xs text-[#64748b] mb-4">Sales split by inventory type</p>
          
          <div className="h-64 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={activeData.categories}
                  cx="50%"
                  cy="50%"
                  outerRadius={85}
                  labelLine={false}
                  dataKey="value"
                >
                  {activeData.categories.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend iconType="circle" layout="vertical" align="right" verticalAlign="middle" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

    </div>
  );
}

