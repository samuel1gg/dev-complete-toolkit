export interface Expense {
  id: string;
  amount: number;
  category: string;
  description: string;
  date: string;
  paymentMethod: 'cash' | 'card' | 'digital' | 'bank';
  tags: string[];
  isRecurring: boolean;
  location?: string;
  receipt?: string;
  aiGenerated?: boolean;
  confidence?: number;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
  budget?: number;
  spent: number;
}

export interface Budget {
  id: string;
  category: string;
  limit: number;
  spent: number;
  period: 'monthly' | 'weekly' | 'yearly';
}

export interface AIInsight {
  id: string;
  type: 'spending-pattern' | 'budget-alert' | 'suggestion' | 'trend';
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high';
  actionable: boolean;
  date: string;
}