import { createClient } from '@/utils/supabase/server';
import { BudgetSelectOption } from '@/interfaces/IBudget';
import { mapBudgetSelectOption } from '@/utils/mappers/budgetSelectOption';

export async function getBudgetSelectOptions() {

    const supabase = await createClient();
    const { data: data, error } = await supabase.rpc('getbudgets');

    let budgetSelectOptions: BudgetSelectOption[] = [];

    if (error) throw error;
    
    budgetSelectOptions = (data ?? []).map(mapBudgetSelectOption);

    return budgetSelectOptions;
}