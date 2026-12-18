export interface BudgetCategoryAmounts {
  categoryid: bigint; 
  id: bigint;
  categoryname: string; 
  plannedamount: number; 
  actualamount: number;
  onetimeamount: number; 
  expensesdifference: number;
  isrecurring: boolean;
  recurringexpenseid: bigint;
  recurringincomeid: bigint;
}