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
  const description = (formData.get("description") as string)?.trim();
  const amount = parseFloat(formData.get("amount") as string);
  const date = formData.get("date") as string;

  if (!categoryId || !description || isNaN(amount) || !date) {
    return { error: "Please fill out all required fields." };
  }

  // Adjust table and column names to match your Supabase schema
  const { error } = await supabase.from("transactions").insert({
    user_id: user.id,
    budget_id: budgetId,
    category_id: categoryId,
    description,
    amount,
    date,
  });

  if (error) {
    return { error: error.message };
  }

  // Re-fetches page.tsx data so DashboardCharts updates immediately
  revalidatePath(`/budget/${budgetId}`);
  revalidatePath("/budget");

  return { success: true };
}
