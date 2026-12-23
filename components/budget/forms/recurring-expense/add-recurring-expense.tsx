"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { TextField, MenuItem, Snackbar } from "@mui/material";
import Button from "@mui/material/Button";
import Alert from "@mui/material/Alert";
import InputAdornment from "@mui/material/InputAdornment";
import { CategorySelectOption } from "@/interfaces/ICategory";
import { CategorySelect } from "@/components/budget/CategorySelect";
import {
  CreateRecurringExpenseAction,
  RecurringExpenseFormState,
} from "@/components/budget/forms/recurring-expense/actions";

interface AddRecurringExpenseFormProps {
  categoryOptions: CategorySelectOption[];
  onSuccess?: () => void;
  onCancel?: () => void;
}

const initialState: RecurringExpenseFormState = {};

export function AddRecurringExpense({
  categoryOptions,
  onSuccess,
  onCancel,
}: AddRecurringExpenseFormProps) {
  const [state, formAction, isPending] = useActionState(
    CreateRecurringExpenseAction,
    initialState
  );

  const formRef = useRef<HTMLFormElement>(null);
  const [isAutoPayment, setIsAutoPayment] = useState(false);
  const [dayOfMonth, setDayOfMonth] = useState('');
  const [toastOpen, setToastOpen] = useState(false);

  // Formats local timezone date as YYYY-MM-DD (avoids UTC rollover)
  const getLocalToday = () => new Date().toLocaleDateString("en-CA");
  const [date, setDate] = useState(getLocalToday);

  useEffect(() => {
    if (state.success) {
      formRef.current?.reset();
      setDate(getLocalToday()); // Reset date back to local today
      setIsAutoPayment(false); // Reset select state on success
      setDayOfMonth('');
      setToastOpen(true); 
      onSuccess?.();
    }
  }, [state.success, onSuccess]);

  const handleAutoPaymentChange = (value: string) => {
    const autoPayEnabled = value === "yes";
    setIsAutoPayment(autoPayEnabled);

    // Clear the input immediately if switched back to "No"
    if (!autoPayEnabled) {
      setDayOfMonth("");
    }
  };

  return (
    <>
    <form ref={formRef} action={formAction} className="flex flex-col gap-5">
      <div>
        <CategorySelect
          name="categoryId"
          options={categoryOptions}
        />
      </div>

      {/* <TextField
        name="description"
        label="Description"
        placeholder="e.g., Grocery Store"
        required
        autoFocus
        fullWidth
        size="small"
        slotProps={{
          inputLabel: { shrink: true }
        }}
      /> */}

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

        {/* <TextField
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
        /> */}

        <TextField
          select
          label="Auto Payment?"
          name="isAutoPayment"
          fullWidth
          size="small"
          value={isAutoPayment ? "yes" : "no"}
          onChange={(e) => handleAutoPaymentChange(e.target.value)}
        >
          <MenuItem value="yes">Yes</MenuItem>
          <MenuItem value="no">No</MenuItem>
        </TextField>

        <TextField
          name="dayOfMonth"
          label="Day of Month"
          type="number"
          placeholder="15"
          value={dayOfMonth}
          onChange={(e) => setDayOfMonth(e.target.value)}
          required={isAutoPayment}
          disabled={!isAutoPayment}
          fullWidth
          size="small"
          slotProps={{
            inputLabel: { shrink: true },
            htmlInput: { min: 1, max: 31 },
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

    <Snackbar
        open={toastOpen}
        autoHideDuration={4000}
        onClose={() => setToastOpen(false)}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      >
        <Alert
          onClose={() => setToastOpen(false)}
          severity="success"
          variant="filled"
          sx={{ width: "100%" }}
        >
          Recurring expense saved!
        </Alert>
      </Snackbar>
      </>
  );
}
