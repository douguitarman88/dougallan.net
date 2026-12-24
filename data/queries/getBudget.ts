import { createClient } from '@/utils/supabase/server';
import { Budget } from '@/interfaces/IBudget';
import { mapBudget } from '@/utils/mappers/budget';

export async function getBudget(budgetId: number) {

    const supabase = await createClient();
    const { data: budgetData, error } = await supabase.rpc('getbudgetpage_budget', {
        p_budgetid: budgetId,
    });

    let budget: Budget | null = null;

    if (error) {
        console.error('FULL SUPABASE ERROR:', JSON.stringify(error, null, 2));
        throw error;
    }
    
    budget = budgetData?.[0] ? mapBudget(budgetData[0]) : null

    return budget;
}
