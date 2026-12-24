"use client";

import { useState } from "react";
import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import Button from "@mui/material/Button";
import { AddTransactionForm } from "./add-transaction";
import { IAddTransactionDrawerProps } from '@/interfaces/IAddTransactionDrawerProps';

export function AddTransactionDrawer({
  budgetId,
  categoryOptions,
}: IAddTransactionDrawerProps) {
  const [open, setOpen] = useState(false);

  const handleSuccess = () => {
    setOpen(false);
  };

  return (
    <>
      {/* Trigger Button */}
      {/* <Button
        variant="contained"
        onClick={() => setOpen(true)}
        size="medium"
      >
        + Add Transaction
      </Button> */}
      <div className="col-span-2 flex items-center justify-start lg:col-span-12">
        <button 
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex cursor-pointer items-center justify-start whitespace-nowrap rounded-sm bg-[#1976d2] px-6 py-2.5 text-base font-medium uppercase tracking-[0.02857em] text-white shadow-[0_3px_1px_-2px_rgba(0,0,0,0.2),0_2px_2px_0_rgba(0,0,0,0.14),0_1px_5px_0_rgba(0,0,0,0.12)] transition-colors duration-200 hover:bg-[#1565c0] hover:shadow-[0_2px_4px_-1px_rgba(0,0,0,0.2),0_4px_5px_0_rgba(0,0,0,0.14),0_1px_10px_0_rgba(0,0,0,0.12)] active:bg-[#115293]">
          Add Transaction +
        </button>
      </div>
        {/* <button
            type="button"
            onClick={() => setOpen(true)}
            className="inline-flex col-span-2 lg:col-span-3 cursor-pointer justify-self-end rounded-sm bg-[#1976d2] px-6 py-2.5 text-base font-medium uppercase whitespace-nowrap tracking-[0.02857em] text-white shadow-[0_3px_1px_-2px_rgba(0,0,0,0.2),0_2px_2px_0_rgba(0,0,0,0.14),0_1px_5px_0_rgba(0,0,0,0.12)] transition-colors duration-200 hover:bg-[#1565c0] hover:shadow-[0_2px_4px_-1px_rgba(0,0,0,0.2),0_4px_5px_0_rgba(0,0,0,0.14),0_1px_10px_0_rgba(0,0,0,0.12)] active:bg-[#115293]"
            >
            + Add Transaction
        </button> */}

      {/* Slide-Over Drawer */}
      <Drawer
        anchor="right"
        open={open}
        onClose={() => setOpen(false)}
        slotProps={{
          paper: {
            className: "w-full max-w-md p-6",
          },
        }}
      >
        <div className="mb-6 flex items-center justify-between border-b pb-4">
          <h2 className="text-lg font-semibold">Add Transaction</h2>
          <IconButton
            aria-label="Close drawer"
            onClick={() => setOpen(false)}
            size="small"
          >
            ✕
          </IconButton>
        </div>

        <AddTransactionForm
          budgetId={budgetId}
          categoryOptions={categoryOptions}
          onSuccess={handleSuccess}
          onCancel={() => setOpen(false)}
        />
      </Drawer>
    </>
  );
}
