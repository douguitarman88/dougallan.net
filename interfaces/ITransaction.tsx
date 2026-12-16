export interface Transaction {
  id: bigint,
  transactionid: bigint, 
  transactionDescription: string, 
  categoryName: string, 
  amount: number, 
  transactionDate: Date
}

//export interface Transaction