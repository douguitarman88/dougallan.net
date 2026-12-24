// app/(budget)/budget/actions.ts
"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/utils/supabase/server"; // adjust to your Supabase server path

export interface TransactionFormState {
  error?: string;
  success?: boolean;
  newTransactionId?: string | number;
}

export async function createTransactionAction(
  prevState: TransactionFormState,
  formData: FormData
): Promise<TransactionFormState> {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return { error: "You must be logged in." };
  }

  const budgetId = formData.get("budgetId") as string;
  const categoryId = formData.get("categoryId") as string;
  const transactiondescription = (formData.get("description") as string)?.trim();
  const amount = parseFloat(formData.get("amount") as string);
  const transactiondate = formData.get("date") as string;

  if (!categoryId || !transactiondescription || isNaN(amount) || !transactiondate) {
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
  const { data, error } = await supabase.rpc("insert_transaction", {
    p_budget_id: budgetId,
    p_category_id: categoryId,
    p_transaction_description: transactiondescription,
    p_amount: amount,
    p_transaction_date: transactiondate,
    p_created_by: user.id,
  });
  
  if (error) {
    return { error: error.message };
  }

  // Extract out_expenseId whether Supabase returns a scalar or an object/array
  const row = Array.isArray(data) ? data[0] : data;
  const newTransactionId =
    typeof row === "object" && row !== null
      ? row.out_expenseid ?? row.out_expenseId
      : row;

  // If no ID was returned, treat it as a failure
  if (!newTransactionId) {
    return {
      success: false,
      error: "Failed to save transaction. No ID was returned.",
    };
  }

  // Re-fetches page.tsx data so DashboardCharts updates immediately
  revalidatePath(`/budget/${budgetId}`);
  revalidatePath("/budget");

  return { success: true, newTransactionId };
}
