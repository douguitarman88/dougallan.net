"use client";
// The function in supabase is not adding the budget category amounts when adding a transaction.
// Consider that there may be a way to eliminate that table.
// Because really, the Daily Expense table are transactions summed up by category.
// The planned amount column may need to come from Recurring.
import { useActionState, useEffect, useRef, useState } from "react";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Alert from "@mui/material/Alert";
import InputAdornment from "@mui/material/InputAdornment";
import { CategorySelectOption } from "@/interfaces/ICategory";
import { CategorySelect } from "@/components/budget/CategorySelect";
import {
  createTransactionAction,
  TransactionFormState,
} from "@/components/budget/forms/transaction/actions";

interface AddTransactionFormProps {
  budgetId: number;
  categoryOptions: CategorySelectOption[];
  onSuccess?: () => void;
  onCancel?: () => void;
}

const initialState: TransactionFormState = {};

export function AddTransactionForm({
  budgetId,
  categoryOptions,
  onSuccess,
  onCancel,
}: AddTransactionFormProps) {
  const [state, formAction, isPending] = useActionState(
    createTransactionAction,
    initialState
  );
  const formRef = useRef<HTMLFormElement>(null);

  // Formats local timezone date as YYYY-MM-DD (avoids UTC rollover)
  const getLocalToday = () => new Date().toLocaleDateString("en-CA");
  const [date, setDate] = useState(getLocalToday);

  useEffect(() => {
    if (state.success) {
      formRef.current?.reset();
      setDate(getLocalToday()); // Reset date back to local today
      onSuccess?.();
    }
  }, [state.success, onSuccess]);

  return (
    <form ref={formRef} action={formAction} className="flex flex-col gap-5">
      <input type="hidden" name="budgetId" value={budgetId} />

      <div>
        {/* <label className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300">
          Category
        </label> */}
        <CategorySelect
          name="categoryId"
          options={categoryOptions}
          // value={categoryId}
          // onChange={setCategoryId}
        />
        {/* <CategorySelect
          name="categoryId"
          options={categoryOptions}
          className="w-full rounded border border-gray-300 p-2.5 text-sm"
        /> */}
      </div>

      <TextField
        name="description"
        label="Description"
        placeholder="e.g., Grocery Store"
        required
        autoFocus
        fullWidth
        size="small"
      />

      <div className="grid grid-cols-2 gap-4">
        <TextField
          name="amount"
          label="Amount"
          type="number"
          placeholder="0.00"
          required
          fullWidth
          size="small"
          slotProps={{
            htmlInput: { step: "0.01", min: "0" },
            input: {
              startAdornment: (
                <InputAdornment position="start">$</InputAdornment>
              ),
            },
          }}
        />

        <TextField
          name="date"
          label="Date"
          type="date"
          required
          fullWidth
          size="small"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          slotProps={{
            inputLabel: { shrink: true },
          }}
        />
      </div>

      {state.error && (
        <Alert severity="error" variant="outlined">
          {state.error}
        </Alert>
      )}

      <div className="flex justify-end gap-2 border-t pt-4">
        {onCancel && (
          <Button
            type="button"
            variant="outlined"
            color="inherit"
            onClick={onCancel}
            disabled={isPending}
          >
            Cancel
          </Button>
        )}
        <Button type="submit" variant="contained" disabled={isPending}>
          {isPending ? "Saving..." : "Save Transaction"}
        </Button>
      </div>
    </form>
  );
}



{/*
I'd recommend using a Next.js Server Action (<form action={...}>) paired with React's useActionState. Since you already set up Supabase on the server and added name="categoryId" to CategorySelect, a Server Action lets you validate and insert the new record directly into Supabase without building an extra API route or managing lots of useState boilerplate.

1. Create the Server Action (actions.ts)

Create an actions.ts file (e.g., app/(budget)/budget/actions.ts) with 'use server' at the top to handle inserting into Supabase and revalidating your /budget page so the charts update automatically:
ts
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
Use code with caution.

2. Create the Client Form Component (AddTransactionForm.tsx)

Because CategorySelect already sets name="categoryId", the <form> automatically collects its selected value when submitted:
tsx
// components/budget/AddTransactionForm.tsx
"use client";

import { useActionState, useEffect, useRef } from "react";
import { CategorySelect } from "./CategorySelect";
import { createTransactionAction, TransactionFormState } from "@/app/(budget)/budget/actions";

interface AddTransactionFormProps {
  budgetId: string;
  categoryOptions: CategorySelectOption[];
}

const initialState: TransactionFormState = {};

export function AddTransactionForm({
  budgetId,
  categoryOptions,
}: AddTransactionFormProps) {
  const [state, formAction, isPending] = useActionState(
    createTransactionAction,
    initialState
  );
  const formRef = useRef<HTMLFormElement>(null);

  // Reset form inputs when submission succeeds
  useEffect(() => {
    if (state.success) {
      formRef.current?.reset();
    }
  }, [state.success]);

  return (
    <form ref={formRef} action={formAction} className="space-y-4 rounded-lg border p-4">
      <h2 className="text-lg font-semibold">Add Transaction</h2>

      {/* Passes the active budgetId automatically 
      <input type="hidden" name="budgetId" value={budgetId} />

      <div>
        <label className="mb-1 block text-sm font-medium">Category</label>
        <CategorySelect
          name="categoryId"
          options={categoryOptions}
          className="w-full rounded border p-2"
        />
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium">Description</label>
        <input
          type="text"
          name="description"
          required
          placeholder="e.g., Grocery Store"
          className="w-full rounded border p-2"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="mb-1 block text-sm font-medium">Amount</label>
          <input
            type="number"
            name="amount"
            step="0.01"
            required
            placeholder="0.00"
            className="w-full rounded border p-2"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium">Date</label>
          <input
            type="date"
            name="date"
            required
            defaultValue={new Date().toISOString().split("T")[0]}
            className="w-full rounded border p-2"
          />
        </div>
      </div>

      {state.error && (
        <p className="text-sm text-red-600">{state.error}</p>
      )}

      {state.success && (
        <p className="text-sm text-green-600">Transaction saved!</p>
      )}

      <button
        type="submit"
        disabled={isPending}
        className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
      >
        {isPending ? "Saving..." : "Save Transaction"}
      </button>
    </form>
  );
}
Use code with caution.

3. Render the Form in page.tsx

You already fetch budgetId and categorySelectOptions in page.tsx, so pass them straight into <AddTransactionForm />:
tsx
<AddTransactionForm
  budgetId={budgetId}
  categoryOptions={categorySelectOptions}
/>
Use code with caution.
Note on CategorySelect reset: Because CategorySelect tracks internalValue in useState when uncontrolled, formRef.current?.reset() clears native <input> tags, while <select> stays on its React state unless you give <CategorySelect key={state.success ? Date.now() : "init"} ... /> or control it with useState in the form.
What fields and Supabase table/RPC will this form save to (e.g., adding a transaction, setting a category budget amount, or recurring income)? Share those details and I can adjust the inputs and database call to match your exact schema.    
    
*/}