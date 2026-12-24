import { createClient } from '@/utils/supabase/server';
import { BudgetRecurringIncome } from '@/interfaces/IBudgetRecurringIncome';
import { mapBudgetRecurringIncome } from '@/utils/mappers/budgetRecurringIncome';

export async function getBudgetPageRecurringIncome(budgetId: number) {

    const supabase = await createClient();
    const { data: budgetRecurringIncomeData, error } = await supabase.rpc('get_budget_page_recurringincome', {
        p_budget_id: budgetId,
    });

    let budgetRecurringIncome: BudgetRecurringIncome[] = [];

    if (error) {
        console.error('FULL SUPABASE ERROR:', JSON.stringify(error, null, 2));
        throw error;
    }
    
    budgetRecurringIncome = (budgetRecurringIncomeData ?? []).map(mapBudgetRecurringIncome);
    
    return budgetRecurringIncome;
}
