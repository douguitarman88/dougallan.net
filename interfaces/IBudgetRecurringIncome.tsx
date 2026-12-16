export interface BudgetRecurringIncome {
  categoryid: bigint;
  id: bigint;
  categoryname: string; 
  plannedamount: number; 
  actualamount: number;
  onetimeamount: number; 
  incomedifference: number;
  isrecurring: boolean;
  recurringexpenseID: bigint;
  recurringincomeID: bigint;
}