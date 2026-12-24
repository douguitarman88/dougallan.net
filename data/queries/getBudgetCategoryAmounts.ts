import { createClient } from '@/utils/supabase/server';
import { BudgetCategoryAmount } from '@/interfaces/IBudgetCategoryAmount';
import { mapBudgetCategoryAmount } from '@/utils/mappers/budgetCategoryAmount';

export async function getBudgetCategoryAmounts(budgetId: number) {

    const supabase = await createClient();
    const { data: budgetCategoryAmountsData, error } = await supabase.rpc('get_budget_page_category_amounts', {
        p_budget_id: budgetId,
    });

    let budgetCategoryAmounts: BudgetCategoryAmount[] = [];

    if (error) {
        console.error('FULL SUPABASE ERROR:', JSON.stringify(error, null, 2));
        throw error;
    }
    
    budgetCategoryAmounts = (budgetCategoryAmountsData ?? []).map(mapBudgetCategoryAmount);

    return budgetCategoryAmounts;
}
