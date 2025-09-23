import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CategoryChart } from '@/components/CategoryChart';
import { SpendingTrend } from '@/components/SpendingTrend';
import { BudgetProgress } from '@/components/BudgetProgress';
import { AIInsightCard } from '@/components/AIInsightCard';
import { ExpenseCard } from '@/components/ExpenseCard';
import { mockExpenses, mockInsights } from '@/data/mockData';
import { 
  Plus, 
  Wallet, 
  TrendingUp, 
  Target,
  Brain,
  Receipt,
  Camera
} from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const totalSpent = mockExpenses.reduce((sum, expense) => sum + expense.amount, 0);
  const monthlyBudget = 2000;
  const budgetUsed = (totalSpent / monthlyBudget) * 100;
  const recentExpenses = mockExpenses.slice(0, 3);
  const priorityInsights = mockInsights.filter(insight => insight.priority === 'high').slice(0, 2);

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto p-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back! Here's your financial overview.</p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Link to="/add-expense">
            <Card className="card-interactive cursor-pointer">
              <CardContent className="p-6 text-center">
                <Plus className="h-8 w-8 mx-auto mb-2 text-primary" />
                <h3 className="font-semibold">Add Expense</h3>
                <p className="text-sm text-muted-foreground">Quick entry</p>
              </CardContent>
            </Card>
          </Link>

          <Card className="card-interactive cursor-pointer">
            <CardContent className="p-6 text-center">
              <Camera className="h-8 w-8 mx-auto mb-2 text-secondary" />
              <h3 className="font-semibold">Scan Receipt</h3>
              <p className="text-sm text-muted-foreground">AI powered</p>
            </CardContent>
          </Card>

          <Link to="/ai-insights">
            <Card className="card-interactive cursor-pointer">
              <CardContent className="p-6 text-center">
                <Brain className="h-8 w-8 mx-auto mb-2 text-accent" />
                <h3 className="font-semibold">AI Insights</h3>
                <p className="text-sm text-muted-foreground">Smart tips</p>
              </CardContent>
            </Card>
          </Link>

          <Link to="/analytics">
            <Card className="card-interactive cursor-pointer">
              <CardContent className="p-6 text-center">
                <TrendingUp className="h-8 w-8 mx-auto mb-2 text-primary" />
                <h3 className="font-semibold">Analytics</h3>
                <p className="text-sm text-muted-foreground">Deep dive</p>
              </CardContent>
            </Card>
          </Link>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="card-elevated animate-fade-in">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Spent</CardTitle>
              <Wallet className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-primary">${totalSpent.toFixed(2)}</div>
              <p className="text-xs text-muted-foreground">This month</p>
            </CardContent>
          </Card>

          <Card className="card-elevated animate-fade-in">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Budget Used</CardTitle>
              <Target className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-accent">{budgetUsed.toFixed(1)}%</div>
              <p className="text-xs text-muted-foreground">
                ${(monthlyBudget - totalSpent).toFixed(2)} remaining
              </p>
            </CardContent>
          </Card>

          <Card className="card-elevated animate-fade-in">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Transactions</CardTitle>
              <Receipt className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-secondary">{mockExpenses.length}</div>
              <p className="text-xs text-muted-foreground">This month</p>
            </CardContent>
          </Card>
        </div>

        {/* Priority AI Insights */}
        {priorityInsights.length > 0 && (
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-semibold flex items-center gap-2">
                <Brain className="h-6 w-6 text-primary" />
                Priority Insights
              </h2>
              <Link to="/ai-insights">
                <Button variant="outline">View All</Button>
              </Link>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {priorityInsights.map((insight) => (
                <AIInsightCard key={insight.id} insight={insight} />
              ))}
            </div>
          </div>
        )}

        {/* Charts and Analytics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <CategoryChart />
          <SpendingTrend />
        </div>

        {/* Recent Activity and Budget */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-semibold">Recent Expenses</h2>
              <Link to="/expenses">
                <Button variant="outline">View All</Button>
              </Link>
            </div>
            <div className="space-y-4">
              {recentExpenses.map((expense) => (
                <ExpenseCard key={expense.id} expense={expense} />
              ))}
            </div>
          </div>

          <BudgetProgress />
        </div>
      </div>
    </div>
  );
}