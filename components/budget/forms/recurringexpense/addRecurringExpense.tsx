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

interface AddRecurringExpenseFormProps {
  //budgetId: number;
  categoryOptions: CategorySelectOption[];
  onSuccess?: () => void;
  onCancel?: () => void;
}

const initialState: TransactionFormState = {};

export function AddRecurringExpenseForm({
  //budgetId,
  categoryOptions,
  onSuccess,
  onCancel,
}: AddRecurringExpenseFormProps) {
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
          {isPending ? "Saving..." : "Save"}
        </Button>
      </div>
    </form>
  );
}

