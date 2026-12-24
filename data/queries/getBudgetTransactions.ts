import { createClient } from '@/utils/supabase/server';
import { Transaction } from '@/interfaces/ITransaction';
import { mapTransaction } from '@/utils/mappers/transaction';

export async function getBudgetTransactions(budgetId: number) {

    const supabase = await createClient();
    const { data: transactionsData, error } = await supabase.rpc('getbudgetpage_transactions', {
        p_budgetid: budgetId,
    });

    let transactions: Transaction[] = [];

    if (error) {
        console.error('FULL SUPABASE ERROR:', JSON.stringify(error, null, 2));
        throw error;
    }
    
    transactions = (transactionsData ?? []).map(mapTransaction);

    return transactions;
}