import type { Transaction, TransactionRow } from '@/interfaces/ITransaction';

export function mapTransaction(row: TransactionRow): Transaction {
  return {
    id: row.transaction_id,
    transactionId: row.transaction_id,
    transactionDescription: row.transaction_description,
    categoryName: row.category_name,
    amount: row.amount,
    isRecurring: row.is_recurring,
    transactionDate: row.transaction_date,
  };
}