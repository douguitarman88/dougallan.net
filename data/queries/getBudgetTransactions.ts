import { createClient } from '@/utils/supabase/server';
import { Transaction } from '@/interfaces/ITransaction';
import { mapTransaction } from '@/utils/mappers/transaction';

export async function getBudgetTransactions(budgetId: string) {

    const supabase = await createClient();
    const { data: transactionsData, error } = await supabase.rpc('getbudgetpage_transactions', {
        p_budgetid: budgetId,
    });

    let transactions: Transaction[] = [];

    transactions = (transactionsData ?? []).map(mapTransaction);

    if (error) throw error;

    return transactions;
}