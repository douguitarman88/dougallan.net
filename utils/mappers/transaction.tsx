import type { Transaction, TransactionRow } from '@/interfaces/ITransaction';

export function mapTransaction(row: TransactionRow): Transaction {
  return {
    id: row.transactionid,
    transactionId: row.transactionid,
    transactionDescription: row.transactiondescription,
    categoryName: row.categoryname,
    amount: row.amount,
    transactionDate: row.transactiondate,
  };
}