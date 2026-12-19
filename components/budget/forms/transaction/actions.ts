// app/(budget)/budget/actions.ts
"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/utils/supabase/server"; // adjust to your Supabase server path

export interface TransactionFormState {
  error?: string;
  success?: boolean;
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
  const { data: passed, error } = await supabase.rpc("addtransaction", {
    p_budgetid: budgetId,
    p_categoryid: categoryId,
    p_transactiondescription: transactiondescription,
    p_amount: amount,
    p_transactiondate: transactiondate,
    p_createdby: user.id,
  });
  
  if (error) {
    return { error: error.message };
  }

  // Re-fetches page.tsx data so DashboardCharts updates immediately
  revalidatePath(`/budget/${budgetId}`);
  revalidatePath("/budget");

  return { success: passed };
}
