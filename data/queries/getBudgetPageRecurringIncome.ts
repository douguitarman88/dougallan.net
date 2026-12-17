import { createClient } from '@/utils/supabase/server';
import { BudgetRecurringIncome } from '@/interfaces/IBudgetRecurringIncome';
import { mapBudgetRecurringIncome } from '@/utils/mappers/budgetRecurringIncome';

export async function getBudgetPageRecurringIncome(budgetId: string) {

    const supabase = await createClient();
    const { data: budgetRecurringIncomeData, error } = await supabase.rpc('getbudgetpage_recurringincome', {
        p_budgetid: budgetId,
    });

    let budgetRecurringIncome: BudgetRecurringIncome[] = [];

    budgetRecurringIncome = (budgetRecurringIncomeData ?? []).map(mapBudgetRecurringIncome);

    if (error) throw error;

    return budgetRecurringIncome;
}
