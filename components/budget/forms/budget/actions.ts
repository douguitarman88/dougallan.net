// app/(budget)/budget/actions.ts
"use server";

//import { revalidatePath } from "next/cache";
import { createClient } from "@/utils/supabase/server"; // adjust to your Supabase server path

export interface BudgetFormState {
  error?: string;
  success?: boolean;
  newBudgetId?: string | number;
}

export async function CreateBudgetAction(
  prevState: BudgetFormState,
  formData: FormData
): Promise<BudgetFormState> {
  const supabase = await createClient();
  const { 
    data: { user } 
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "You must be logged in." };
  }

  //const categoryId = formData.get("categoryId") as string;
  const budgetName = (formData.get("budgetName") as string)?.trim();
  const budgetMonthYear = formData.get("budgetMonthYear") as string;
  const startBalance = parseFloat(formData.get("startBalance") as string);

  // 1. Validate core required fields
  if (!budgetName || !budgetMonthYear || isNaN(startBalance)) {
    return { error: "Please fill out all required fields." };
  }

  // Adjust table and column names to match your Supabase schema
  // This actually does an insert and it works
  // const { error } = await supabase.from("transactions").insert({
  //   createdby: user.id,
  //   budgetid: budgetId,
  //   categoryid: categoryId,
  //   transactiondescription,
  //   amount,
  //   transactiondate,
  // });
  const { data, error } = await supabase.rpc("insert_budget_new", {
    p_budget_name: budgetName,
    p_budget_month_year: budgetMonthYear,
    p_start_balance: startBalance,
    p_created_by: user.id,
  });
  
  if (error) {
    return { error: error.message };
  }

  // Extract out_expenseId whether Supabase returns a scalar or an object/array
  const row = Array.isArray(data) ? data[0] : data;
  const newBudgetId =
    typeof row === "object" && row !== null
      ? row.out_budget_id ?? row.out_budget_id
      : row;

  // If no ID was returned, treat it as a failure
  if (!newBudgetId) {
    return {
      success: false,
      error: "Failed to save recurring expense. No ID was returned.",
    };
  }

  // Re-fetches page.tsx data so DashboardCharts updates immediately
//   revalidatePath(`/budget/${budgetId}`);
   //revalidatePath("/budget");

  return { success: true, newBudgetId };
}
