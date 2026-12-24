import { createClient } from '@/utils/supabase/server';
import { BudgetSelectOption } from '@/interfaces/IBudget';
import { mapBudgetSelectOption } from '@/utils/mappers/budgetSelectOption';

export async function getBudgetSelectOptions() {

    const supabase = await createClient();
    const { data: data, error } = await supabase.rpc('get_budgets');

    let budgetSelectOptions: BudgetSelectOption[] = [];

    if (error) {
        console.error('FULL SUPABASE ERROR:', JSON.stringify(error, null, 2));
        throw error;
    }
    
    budgetSelectOptions = (data ?? []).map(mapBudgetSelectOption);

    return budgetSelectOptions;
}