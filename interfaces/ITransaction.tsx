export type TransactionRow = {
  id: number,
  transactionid: number,
  transactiondescription: string,
  categoryname: string,
  amount: number,
  transactiondate: string
}

export interface Transaction {
  id: number,
  transactionId: number, 
  transactionDescription: string, 
  categoryName: string, 
  amount: number, 
  transactionDate: string
}

// export function mapTransaction(row: TransactionRow): Transaction {
//   return {
//     id: row.transactionid,
//     transactionId: row.transactionid,
//     transactionDescription: row.transactiondescription,
//     categoryName: row.categoryname,
//     amount: row.amount,
//     transactionDate: row.transactiondate,
//   };
// }