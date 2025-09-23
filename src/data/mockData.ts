import { Expense, Category, Budget, AIInsight } from '@/types/expense';

export const mockExpenses: Expense[] = [
  {
    id: '1',
    amount: 25.99,
    category: 'Food & Dining',
    description: 'Lunch at Subway',
    date: '2024-01-15',
    paymentMethod: 'card',
    tags: ['lunch', 'fast-food'],
    isRecurring: false,
    location: 'Downtown Plaza',
    aiGenerated: true,
    confidence: 0.95
  },
  {
    id: '2',
    amount: 89.50,
    category: 'Transportation',
    description: 'Gas Station Fill-up',
    date: '2024-01-14',
    paymentMethod: 'card',
    tags: ['gas', 'vehicle'],
    isRecurring: false,
    location: 'Shell Station',
    aiGenerated: true,
    confidence: 0.89
  },
  {
    id: '3',
    amount: 1299.99,
    category: 'Shopping',
    description: 'MacBook Air M2',
    date: '2024-01-12',
    paymentMethod: 'card',
    tags: ['electronics', 'laptop', 'work'],
    isRecurring: false,
    location: 'Apple Store',
    aiGenerated: false,
    confidence: 1.0
  },
  {
    id: '4',
    amount: 45.20,
    category: 'Utilities',
    description: 'Internet Bill',
    date: '2024-01-10',
    paymentMethod: 'bank',
    tags: ['internet', 'monthly'],
    isRecurring: true,
    aiGenerated: false,
    confidence: 1.0
  },
  {
    id: '5',
    amount: 12.75,
    category: 'Food & Dining',
    description: 'Coffee at Starbucks',
    date: '2024-01-15',
    paymentMethod: 'digital',
    tags: ['coffee', 'morning'],
    isRecurring: false,
    location: 'Starbucks Downtown',
    aiGenerated: true,
    confidence: 0.92
  },
  {
    id: '6',
    amount: 67.33,
    category: 'Groceries',
    description: 'Weekly Grocery Shopping',
    date: '2024-01-13',
    paymentMethod: 'card',
    tags: ['groceries', 'weekly'],
    isRecurring: true,
    location: 'Walmart',
    aiGenerated: true,
    confidence: 0.87
  }
];

export const mockCategories: Category[] = [
  {
    id: '1',
    name: 'Food & Dining',
    icon: '🍽️',
    color: 'hsl(142, 71%, 45%)',
    budget: 400,
    spent: 38.74
  },
  {
    id: '2',
    name: 'Transportation',
    icon: '🚗',
    color: 'hsl(214, 84%, 56%)',
    budget: 200,
    spent: 89.50
  },
  {
    id: '3',
    name: 'Shopping',
    icon: '🛍️',
    color: 'hsl(38, 92%, 50%)',
    budget: 500,
    spent: 1299.99
  },
  {
    id: '4',
    name: 'Utilities',
    icon: '⚡',
    color: 'hsl(270, 95%, 75%)',
    budget: 150,
    spent: 45.20
  },
  {
    id: '5',
    name: 'Groceries',
    icon: '🛒',
    color: 'hsl(120, 60%, 50%)',
    budget: 300,
    spent: 67.33
  },
  {
    id: '6',
    name: 'Healthcare',
    icon: '🏥',
    color: 'hsl(0, 84%, 60%)',
    budget: 200,
    spent: 0
  },
  {
    id: '7',
    name: 'Entertainment',
    icon: '🎬',
    color: 'hsl(300, 76%, 72%)',
    budget: 150,
    spent: 0
  },
  {
    id: '8',
    name: 'Education',
    icon: '📚',
    color: 'hsl(190, 81%, 67%)',
    budget: 100,
    spent: 0
  }
];

export const mockBudgets: Budget[] = [
  {
    id: '1',
    category: 'Food & Dining',
    limit: 400,
    spent: 38.74,
    period: 'monthly'
  },
  {
    id: '2',
    category: 'Transportation',
    limit: 200,
    spent: 89.50,
    period: 'monthly'
  },
  {
    id: '3',
    category: 'Shopping',
    limit: 500,
    spent: 1299.99,
    period: 'monthly'
  },
  {
    id: '4',
    category: 'Groceries',
    limit: 300,
    spent: 67.33,
    period: 'monthly'
  }
];

export const mockInsights: AIInsight[] = [
  {
    id: '1',
    type: 'budget-alert',
    title: 'Shopping Budget Exceeded',
    description: 'You\'ve spent $1,299.99 on shopping this month, which is 159.9% over your $500 budget.',
    priority: 'high',
    actionable: true,
    date: '2024-01-15'
  },
  {
    id: '2',
    type: 'spending-pattern',
    title: 'Daily Coffee Habit',
    description: 'You spend an average of $12.75 on coffee daily. Consider brewing at home to save $350+ monthly.',
    priority: 'medium',
    actionable: true,
    date: '2024-01-15'
  },
  {
    id: '3',
    type: 'suggestion',
    title: 'Optimize Fuel Expenses',
    description: 'Gas prices are 15% lower at stations within 2 miles of your usual route.',
    priority: 'low',
    actionable: true,
    date: '2024-01-14'
  },
  {
    id: '4',
    type: 'trend',
    title: 'Spending Trend Analysis',
    description: 'Your spending has increased by 23% compared to last month, primarily in the Shopping category.',
    priority: 'medium',
    actionable: false,
    date: '2024-01-13'
  }
];