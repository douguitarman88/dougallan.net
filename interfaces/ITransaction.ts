export type TransactionRow = {
  id: number,
  transaction_id: number,
  transaction_description: string,
  category_name: string,
  amount: number,
  is_recurring: boolean,
  transaction_date: string
}

export interface Transaction {
  id: number,
  transactionId: number, 
  transactionDescription: string, 
  categoryName: string, 
  amount: number, 
  isRecurring: boolean,
  transactionDate: string
}