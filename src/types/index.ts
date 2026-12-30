export type ScreenId =
  | 'welcome'
  | 'login'
  | 'register'
  | 'home'
  | 'balance'
  | 'history'
  | 'tx-detail'
  | 'transfer'
  | 'transfer-confirm'
  | 'transfer-success'
  | 'profile'
  | 'settings'
  | 'notifications';

export type TransactionType = 'income' | 'expense' | 'transfer';

export type TransactionCategory =
  | 'Salary'
  | 'Freelance'
  | 'Dining'
  | 'Shopping'
  | 'Groceries'
  | 'Utilities'
  | 'Transport'
  | 'Entertainment'
  | 'Transfer'
  | 'Investments'
  | 'Health';

export interface Transaction {
  id: string;
  title: string;
  merchant: string;
  category: TransactionCategory;
  amount: number; // positive for income, negative for expense/transfer out
  type: TransactionType;
  date: string; // ISO date string
  time: string;
  status: 'Completed' | 'Pending';
  referenceId: string;
  paymentMethod: string;
  note?: string;
  location?: string;
}

export interface Contact {
  id: string;
  name: string;
  handle: string;
  bank: string;
  accountLast4: string;
  initials: string;
  color: string;
}

export interface AccountCard {
  id: string;
  name: string;
  type: 'Checking' | 'Savings' | 'Virtual Debit';
  numberMasked: string;
  balance: number;
  apy?: string;
  color: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  type: 'transfer' | 'security' | 'reward' | 'bill';
}

export interface UserProfile {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  tier: string;
  memberSince: string;
  customerId: string;
}

export interface TransferDraft {
  recipient: Contact | null;
  amount: string;
  fromAccountId: string;
  note: string;
  schedule: 'Instant' | 'Next Day';
}

export interface MonthlyCashflow {
  month: string;
  income: number;
  expense: number;
}
