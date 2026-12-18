export type TransactionRow = {
  id: number,
  transactionid: number,
  transactiondescription: string,
  categoryname: string,
  amount: number,
  isrecurring: boolean,
  transactiondate: string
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