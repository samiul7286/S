
export enum TransactionType {
  INCOME = 'INCOME',
  EXPENSE = 'EXPENSE'
}

export enum Category {
  FOOD = 'Food',
  TRANSPORT = 'Transport',
  EDUCATION = 'Education',
  RENT = 'Rent',
  MOBILE = 'Mobile',
  SALARY = 'Salary',
  OTHER = 'Other'
}

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  category: Category;
  note: string;
  date: string;
  createdAt: number;
}

export interface UserProfile {
  name: string;
  avatar?: string;
}

export type View = 'dashboard' | 'history' | 'profile' | 'add';
