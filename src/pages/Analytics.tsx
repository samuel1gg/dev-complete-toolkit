import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { CategoryChart } from '@/components/CategoryChart';
import { SpendingTrend } from '@/components/SpendingTrend';
import { BudgetProgress } from '@/components/BudgetProgress';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { mockExpenses, mockCategories } from '@/data/mockData';
import { 
  TrendingUp, 
  TrendingDown, 
  Calendar,
  DollarSign,
  Target,
  Activity
} from 'lucide-react';
import { useState } from 'react';

export default function Analytics() {
  const [timeframe, setTimeframe] = useState('month');

  // Calculate analytics data
  const totalSpent = mockExpenses.reduce((sum, expense) => sum + expense.amount, 0);
  const avgPerTransaction = totalSpent / mockExpenses.length;
  const lastMonthSpending = totalSpent * 0.85; // Mock data
  const spendingChange = ((totalSpent - lastMonthSpending) / lastMonthSpending) * 100;

  // Monthly breakdown data
  const monthlyData = [
    { month: 'Oct', amount: 1654.32 },
    { month: 'Nov', amount: 1432.18 },
    { month: 'Dec', amount: 1876.45 },
    { month: 'Jan', amount: totalSpent },
  ];

  // Category comparison data
  const categoryComparison = mockCategories.map(category => {
    const categoryExpenses = mockExpenses.filter(expense => expense.category === category.name);
    const currentSpent = categoryExpenses.reduce((sum, expense) => sum + expense.amount, 0);
    const lastMonthSpent = currentSpent * (0.7 + Math.random() * 0.6); // Mock data
    
    return {
      category: category.name,
      current: currentSpent,
      previous: lastMonthSpent,
      change: currentSpent > 0 ? ((currentSpent - lastMonthSpent) / lastMonthSpent) * 100 : 0
    };
  }).filter(item => item.current > 0);

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto p-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2">Analytics</h1>
            <p className="text-muted-foreground">
              Deep insights into your spending patterns and financial trends.
            </p>
          </div>
          
          <Select value={timeframe} onValueChange={setTimeframe}>
            <SelectTrigger className="w-48">
              <Calendar className="h-4 w-4 mr-2" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="week">This Week</SelectItem>
              <SelectItem value="month">This Month</SelectItem>
              <SelectItem value="quarter">This Quarter</SelectItem>
              <SelectItem value="year">This Year</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="card-elevated animate-fade-in">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Spent</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${totalSpent.toFixed(2)}</div>
              <div className="flex items-center text-xs text-muted-foreground">
                {spendingChange >= 0 ? (
                  <TrendingUp className="h-3 w-3 mr-1 text-destructive" />
                ) : (
                  <TrendingDown className="h-3 w-3 mr-1 text-secondary" />
                )}
                {Math.abs(spendingChange).toFixed(1)}% from last month
              </div>
            </CardContent>
          </Card>

          <Card className="card-elevated animate-fade-in">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg per Transaction</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${avgPerTransaction.toFixed(2)}</div>
              <p className="text-xs text-muted-foreground">
                Across {mockExpenses.length} transactions
              </p>
            </CardContent>
          </Card>

          <Card className="card-elevated animate-fade-in">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Most Expensive</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                ${Math.max(...mockExpenses.map(e => e.amount)).toFixed(2)}
              </div>
              <p className="text-xs text-muted-foreground">
                {mockExpenses.find(e => e.amount === Math.max(...mockExpenses.map(ex => ex.amount)))?.category}
              </p>
            </CardContent>
          </Card>

          <Card className="card-elevated animate-fade-in">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Budget Efficiency</CardTitle>
              <Target className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">74%</div>
              <p className="text-xs text-muted-foreground">
                Of monthly budget used
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Charts Row 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <CategoryChart />
          <SpendingTrend />
        </div>

        {/* Monthly Comparison */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <Card className="card-elevated animate-slide-up">
            <CardHeader>
              <CardTitle>Monthly Comparison</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={monthlyData}>
                    <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                    <XAxis 
                      dataKey="month" 
                      tick={{ fill: 'hsl(var(--muted-foreground))' }}
                    />
                    <YAxis 
                      tick={{ fill: 'hsl(var(--muted-foreground))' }}
                    />
                    <Tooltip 
                      formatter={(value: number) => [`$${value.toFixed(2)}`, 'Amount']}
                      labelStyle={{ color: 'hsl(var(--foreground))' }}
                      contentStyle={{ 
                        backgroundColor: 'hsl(var(--card))',
                        border: '1px solid hsl(var(--border))',
                        borderRadius: '8px'
                      }}
                    />
                    <Bar 
                      dataKey="amount" 
                      fill="hsl(var(--primary))" 
                      radius={[4, 4, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <BudgetProgress />
        </div>

        {/* Category Performance */}
        <Card className="card-elevated animate-bounce-in">
          <CardHeader>
            <CardTitle>Category Performance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {categoryComparison.map((item) => (
                <div key={item.category} className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
                  <div>
                    <h4 className="font-semibold">{item.category}</h4>
                    <p className="text-sm text-muted-foreground">
                      ${item.current.toFixed(2)} this month
                    </p>
                  </div>
                  <div className="text-right">
                    <div className={`flex items-center ${
                      item.change >= 0 ? 'text-destructive' : 'text-secondary'
                    }`}>
                      {item.change >= 0 ? (
                        <TrendingUp className="h-4 w-4 mr-1" />
                      ) : (
                        <TrendingDown className="h-4 w-4 mr-1" />
                      )}
                      {Math.abs(item.change).toFixed(1)}%
                    </div>
                    <p className="text-xs text-muted-foreground">
                      vs last month
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}