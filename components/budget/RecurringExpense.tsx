import { BudgetCategoryAmount } from "@/interfaces/IBudgetCategoryAmount";
import { DataGrid, type GridColDef } from '@mui/x-data-grid';
import { RecurringExpense } from '@/interfaces/IRecurringExpense';

// export default function RecurringExpense2({
//     budgetCategoryAmount
// }: BudgetCategoryAmount) {

//     const rowsRecurringExp: RecurringExpense[] = [];

//     for (const bca of budgetCategoryAmount) {
    
//       if (bca.isrecurring === true) {
//         rowsRecurringExp.push({
//           id: bca.categoryid,
//           categoryname: bca.categoryname,
//           plannedamount: bca.plannedamount,
//           actualamount: bca.actualamount
//         });
//       }
//     }
    
//     const columnsRecurringExp: GridColDef[] = [
//       //{ field: 'id', headerName: 'id', width: 180 },
//       { field: 'categoryname', headerName: 'Category', width: 240 },
//       { field: 'plannedamount', headerName: 'Amount', width: 240 },
//       { field: 'actualamount', headerName: 'Amount', width: 240 }
//     ];
// }