import { createClient } from '@/utils/supabase/server';
import { BudgetCategoryAmount } from '@/interfaces/IBudgetCategoryAmount';
import { mapBudgetCategoryAmount } from '@/utils/mappers/budgetCategoryAmount';

export async function getBudgetCategoryAmounts(budgetId: number) {

    const supabase = await createClient();
    const { data: budgetCategoryAmountsData, error } = await supabase.rpc('getbudgetpage_budgetcatamounts', {
        p_budgetid: budgetId,
    });

    let budgetCategoryAmounts: BudgetCategoryAmount[] = [];

    if (error) {
        console.error('FULL SUPABASE ERROR:', JSON.stringify(error, null, 2));
        throw error;
    }
    
    budgetCategoryAmounts = (budgetCategoryAmountsData ?? []).map(mapBudgetCategoryAmount);

    return budgetCategoryAmounts;
}
