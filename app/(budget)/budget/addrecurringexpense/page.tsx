import { createClient } from "@/utils/supabase/server";
import { AddRecurringExpenseForm } from '@/components/budget/forms/recurringexpense/addRecurringExpense';
import { CategorySelectOption } from '@/interfaces/ICategory';
import { getCategorySelectOptions } from '@/data/queries/getCategorySelectOptions';

export default async function AddRecurringExpense() {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    let categorySelectOptions: CategorySelectOption[] = [];

    if (user) {
        categorySelectOptions = await getCategorySelectOptions();
    }

    return (
        <div className="mx-auto max-w-lg py-8 px-4">
        <div className="mb-6">
            <h1 className="text-2xl font-bold">Add Recurring Expense</h1>
            <p className="text-sm text-gray-500">
            Set up a monthly bill or automatic expense.
            </p>
        </div>

        {user && (
            <AddRecurringExpenseForm categoryOptions={categorySelectOptions ?? []} />
        )}
        </div>
    );
}
