// app/(budget)/budget/actions.ts
"use server";

//import { revalidatePath } from "next/cache";
import { createClient } from "@/utils/supabase/server"; // adjust to your Supabase server path

export interface RecurringExpenseFormState {
  error?: string;
  success?: boolean;
  newRecurringExpenseId?: string | number;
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
  const { data, error } = await supabase.rpc("insert_recurring_expense", {
    p_category_id: categoryId,
    //p_transactiondescription: description,
    p_amount: amount,
    p_is_auto_payment: isAutoPayment,
    p_day_of_month: isAutoPayment ? dayOfMonth : null,
    p_created_by: user.id,
  });
  
  if (error) {
    return { error: error.message };
  }

  // Extract out_expenseId whether Supabase returns a scalar or an object/array
  const row = Array.isArray(data) ? data[0] : data;
  const newRecurringExpenseId =
    typeof row === "object" && row !== null
      ? row.out_expenseid ?? row.out_expenseId
      : row;

  // If no ID was returned, treat it as a failure
  if (!newRecurringExpenseId) {
    return {
      success: false,
      error: "Failed to save recurring expense. No ID was returned.",
    };
  }

  // Re-fetches page.tsx data so DashboardCharts updates immediately
//   revalidatePath(`/budget/${budgetId}`);
   //revalidatePath("/budget");

  return { success: true, newRecurringExpenseId };
}
