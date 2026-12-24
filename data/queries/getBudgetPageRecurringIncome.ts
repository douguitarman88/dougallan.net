import { createClient } from '@/utils/supabase/server';
import { BudgetRecurringIncome } from '@/interfaces/IBudgetRecurringIncome';
import { mapBudgetRecurringIncome } from '@/utils/mappers/budgetRecurringIncome';

export async function getBudgetPageRecurringIncome(budgetId: number) {

    const supabase = await createClient();
    const { data: budgetRecurringIncomeData, error } = await supabase.rpc('getbudgetpage_recurringincome', {
        p_budgetid: budgetId,
    });

    let budgetRecurringIncome: BudgetRecurringIncome[] = [];

    if (error) throw error;
    
    budgetRecurringIncome = (budgetRecurringIncomeData ?? []).map(mapBudgetRecurringIncome);
    
    return budgetRecurringIncome;
}
