import { notFound } from 'next/navigation';
import { createClient } from '@/utils/supabase/server';
//import { signOut } from '../../(login)/login/actions' //'../login/actions'
import DashboardCharts from "@/components/budget/DashboardCharts";
import { DashboardChartsClient } from '@/components/budget/DashboardChartsClient';
import SideBarTest from '@/components/budget/sidebar';

import { Transaction } from '@/interfaces/ITransaction';
import { getBudgetTransactions } from '@/data/queries/getBudgetTransactions';
import { getBudgetSelectOptions } from '@/data/queries/getBudgetSelectOptions';

import { Budget, BudgetSelectOption } from '@/interfaces/IBudget';
import { getBudget } from '@/data/queries/getBudget';

import { BudgetCategoryAmount } from '@/interfaces/IBudgetCategoryAmount';
import { getBudgetCategoryAmounts } from '@/data/queries/getBudgetCategoryAmounts';

import { BudgetRecurringIncome } from '@/interfaces/IBudgetRecurringIncome';
import { getBudgetPageRecurringIncome } from '@/data/queries/getBudgetPageRecurringIncome';

import { BudgetSelect } from '@/components/budget/BudgetSelect';
import type { SelectedValue } from '@/interfaces/ISelectOption';

import { IBudgetPageProps } from '@/interfaces/IBudgetPageProps';

// test
import { CategorySelectOption } from '@/interfaces/ICategory';
import { CategorySelect } from '@/components/budget/CategorySelect';
import { getCategorySelectOptions } from '@/data/queries/getCategorySelectOptions';
//import { AddTransactionDrawer } from '@/components/budget/forms/transaction/addTransactionDrawer';

export default async function BudgetPage({ params }: IBudgetPageProps) {
  const resolvedParams = await params;
  //console.log("RESOLVED PARAMS:", resolvedParams);
  const budgetId = (resolvedParams.budgetId?.[0] as SelectedValue) || 1;
  
  const supabase = await createClient();
  // 2. Fetch the user profile data securely on the backend
  const { data: { user } } = await supabase.auth.getUser()

  // 3. Call your Postgres RPC function directly from the server!
  let budget: Budget | null = null;
  let budgetCategoryAmounts: BudgetCategoryAmount[] = [];
  let budgetRecurringIncome: BudgetRecurringIncome[] = [];
  let transactions: Transaction[] = [];
  let budgetSelectOptions: BudgetSelectOption[] = [];
  let categorySelectOptions: CategorySelectOption[] = [];

  if (user) {
    // ALL AT ONCE METHOD
    [
      budget,
      budgetCategoryAmounts,
      budgetRecurringIncome,
      transactions,
      budgetSelectOptions,
      categorySelectOptions
    ] = await Promise.all([
      getBudget(budgetId),
      getBudgetCategoryAmounts(budgetId),
      getBudgetPageRecurringIncome(budgetId),
      getBudgetTransactions(budgetId),
      getBudgetSelectOptions(),
      getCategorySelectOptions()
  ]);
    // ONE AFTER THE OTHER METHOD
    // budget = await getBudget(budgetId);
    // budgetCategoryAmounts = await getBudgetCategoryAmounts(budgetId);
    // budgetRecurringIncome = await getBudgetPageRecurringIncome(budgetId);
    // transactions = await getBudgetTransactions(budgetId);
    // budgetSelectOptions = await getBudgetSelectOptions();
    //categorySelectOptions = await getCategorySelectOptions()
  }

  const firstName = user?.user_metadata?.first_name || "Guest"
  // const supabase = await createClient()

  // // Always use getUser() on the server for security verification, not getSession()
  // const { data: { user }, error } = await supabase.auth.getUser()

  // if (error || !user) {
  //   redirect('/login')
  // }
  if (!budget) {
    notFound(); // Or return <p>Budget not found.</p>;
  }

  return (
    <main className="flex-1 overflow-y-auto">
     <div className="p-10 lg:p-0 space-y-12">
        <div className="flex items-end justify-between border-b border-slate-200 pb-12">
           <div>
              <span className="text-[10px] font-black text-indigo-600 uppercase tracking-[0.4em]">Integrated Layout</span>
              <h1 className="text-5xl font-black text-slate-900 tracking-tighter">Current Budget</h1>
              <h1>Welcome {firstName} to your Budget</h1>
              {budget && <p>{budget.budgetName}</p>}

              {/* Budget DDL */}
              <div className="relative z-20 inline-block bg-[#f1f5f9] rounded-md px-2 py-1 border border-[#e2e8f0]">
                <BudgetSelect budgetId={budgetId} options={budgetSelectOptions} />
                {/* <CategorySelect options={categorySelectOptions} /> */}
              </div>

      {/* <p>Logged in as: <strong>{user.email}</strong></p> */}

      {/* 1. Only show the logout button if a user session actually exists */}
        {/* {user && (
          <form action={signOut}>
            <button 
              type="submit" 
              style={{
                padding: '0.5rem 1rem',
                backgroundColor: '#ef4444',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
                fontWeight: 'bold'
              }}
            >
              Log Out
            </button>
          </form>
        )} */}
           </div>
        </div>

        {/* <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
           <div className="h-[40rem] bg-white rounded-[4rem] border border-slate-200 shadow-sm p-12">
              <div className="h-full w-full bg-slate-50/50 rounded-[3rem] border border-dashed border-slate-200"></div>
           </div>
           <div className="space-y-12">
              <div className="h-72 bg-white rounded-[3rem] border border-slate-200 shadow-sm p-10"></div>
              <div className="h-72 bg-white rounded-[3rem] border border-slate-200 shadow-sm p-10"></div>
           </div>
        </div> */}

        {/* TESTING FORM */}
        {/* <AddTransactionForm
          budgetId={budgetId}
          categoryOptions={categorySelectOptions}
        /> */}
        {/* <AddTransactionDrawer
          budgetId={budgetId}
          categoryOptions={categorySelectOptions}
        /> */}

        {/* --- INJECT THE RECHARTS LAYOUT INTERACTIVITY HERE --- */}
        {budget && (
          // <DashboardCharts budget={budget} budgetCategoryAmounts={budgetCategoryAmounts} budgetRecurringIncome={budgetRecurringIncome} transactions={transactions} />
          <DashboardChartsClient
            budget={budget}
            budgetCategoryAmounts={budgetCategoryAmounts}
            budgetRecurringIncome={budgetRecurringIncome}
            transactions={transactions}
            categorySelectOptions={categorySelectOptions}
          />
        )}
     </div>
  </main>
    // <main style={{ padding: '2rem' }}>
      // <h1>Welcome to your Budget</h1>
      // <p>Logged in as: <strong>{user.email}</strong></p>

      // {/* 1. Only show the logout button if a user session actually exists */}
      //   {user && (
      //     <form action={signOut}>
      //       <button 
      //         type="submit" 
      //         style={{
      //           padding: '0.5rem 1rem',
      //           backgroundColor: '#ef4444',
      //           color: 'white',
      //           border: 'none',
      //           borderRadius: '4px',
      //           cursor: 'pointer',
      //           fontWeight: 'bold'
      //         }}
      //       >
      //         Log Out
      //       </button>
      //     </form>
      //   )}
    // </main>
  )
}