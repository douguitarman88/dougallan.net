import { createClient } from '@/utils/supabase/server';
import { BudgetCategoryAmount } from '@/interfaces/IBudgetCategoryAmount';
import { mapBudgetCategoryAmount } from '@/utils/mappers/budgetCategoryAmount';

export async function getBudgetCategoryAmounts(budgetId: string) {

    const supabase = await createClient();
    const { data: budgetCategoryAmountsData, error } = await supabase.rpc('getbudgetpage_budgetcatamounts', {
        p_budgetid: budgetId,
    });

    let budgetCategoryAmounts: BudgetCategoryAmount[] = [];

    if (error) throw error;
    
    budgetCategoryAmounts = (budgetCategoryAmountsData ?? []).map(mapBudgetCategoryAmount);

    return budgetCategoryAmounts;
}
