
export interface BudgetItem {
  id: number;
  category: string;
  name: string;
  planned: number;
  spent: number;
}

export interface CategoryGroup {
  name: string;
  items: BudgetItem[];
  subtotal: number;
}

export type TransactionType = 'INCOME' | 'EXPENSE';

export interface Transaction {
  id: string;
  timestamp: number;
  type: TransactionType;
  amount: number;
  itemId?: number;
  itemName?: string;
}

export interface BudgetState {
  income: number;
  categories: CategoryGroup[];
  transactions: Transaction[];
}

export type AppCommand = 
  | { type: 'transaction'; amount: number; line: number }
  | { type: 'reset' };
