import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { mockBudgets } from '@/data/mockData';
import { AlertTriangle, CheckCircle, Clock } from 'lucide-react';

export function BudgetProgress() {
  const getBudgetStatus = (spent: number, limit: number) => {
    const percentage = (spent / limit) * 100;
    
    if (percentage >= 100) return { status: 'over', color: 'destructive', icon: AlertTriangle };
    if (percentage >= 80) return { status: 'warning', color: 'warning', icon: Clock };
    return { status: 'good', color: 'success', icon: CheckCircle };
  };

  return (
    <Card className="card-elevated animate-bounce-in">
      <CardHeader>
        <CardTitle>Budget Progress</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {mockBudgets.map((budget) => {
          const percentage = (budget.spent / budget.limit) * 100;
          const { status, color, icon: StatusIcon } = getBudgetStatus(budget.spent, budget.limit);
          
          return (
            <div key={budget.id} className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="font-medium">{budget.category}</span>
              <Badge variant={color === 'destructive' ? 'destructive' : color === 'warning' ? 'warning' : 'secondary'}>
                <StatusIcon className="h-3 w-3 mr-1" />
                {percentage.toFixed(0)}%
              </Badge>
              </div>
              
              <Progress 
                value={Math.min(percentage, 100)} 
                className={`h-2 ${
                  status === 'over' ? 'bg-destructive/20' : 
                  status === 'warning' ? 'bg-accent/20' : 'bg-secondary/20'
                }`}
              />
              
              <div className="flex justify-between text-sm text-muted-foreground">
                <span>${budget.spent.toFixed(2)} spent</span>
                <span>${budget.limit.toFixed(2)} limit</span>
              </div>
              
              <div className="text-xs text-muted-foreground">
                ${(budget.limit - budget.spent).toFixed(2)} remaining
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}