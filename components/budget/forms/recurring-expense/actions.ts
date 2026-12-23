// app/(budget)/budget/actions.ts
"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/utils/supabase/server"; // adjust to your Supabase server path

export interface RecurringExpenseFormState {
  error?: string;
  success?: boolean;
}

export async function CreateRecurringExpenseAction(
  prevState: RecurringExpenseFormState,
  formData: FormData
): Promise<RecurringExpenseFormState> {
  const supabase = await createClient();
  const { 
    data: { user } 
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "You must be logged in." };
  }

  const categoryId = formData.get("categoryId") as string;
  //const description = (formData.get("description") as string)?.trim();
  const amount = parseFloat(formData.get("amount") as string);
  const isAutoPayment = formData.get("isAutoPayment") === "yes";

  const rawDayOfMonth = formData.get("dayOfMonth") as string;
  const dayOfMonth = rawDayOfMonth ? parseInt(rawDayOfMonth, 10) : null;

  // 1. Validate core required fields
  if (!categoryId || isNaN(amount)) {
    return { error: "Please fill out all required fields." };
  }

  // 2. Enforce conditional requirement: Day of Month is required if Auto Payment is Yes
  if (
    isAutoPayment &&
    (dayOfMonth === null || isNaN(dayOfMonth) || dayOfMonth < 1 || dayOfMonth > 31)
  ) {
    return {
      error: "Please enter a valid day of the month (1–31) for auto payments.",
    };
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
  const { data: passed, error } = await supabase.rpc("insertrecurringexpense", {
    p_categoryid: categoryId,
    //p_transactiondescription: description,
    p_amount: amount,
    p_isautopayment: isAutoPayment,
    p_dayofmonth: isAutoPayment ? dayOfMonth : null,
    p_createdby: user.id,
  });
  
  if (error) {
    return { error: error.message };
  }

  // Re-fetches page.tsx data so DashboardCharts updates immediately
//   revalidatePath(`/budget/${budgetId}`);
   revalidatePath("/budget");

  return { success: passed ?? true };
}
