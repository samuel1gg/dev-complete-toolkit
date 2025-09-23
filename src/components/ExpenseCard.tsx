import { Expense } from '@/types/expense';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Calendar, 
  MapPin, 
  CreditCard, 
  Repeat, 
  Brain, 
  Edit, 
  Trash2,
  Receipt
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface ExpenseCardProps {
  expense: Expense;
  onEdit?: (expense: Expense) => void;
  onDelete?: (id: string) => void;
}

export function ExpenseCard({ expense, onEdit, onDelete }: ExpenseCardProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getPaymentMethodIcon = (method: string) => {
    switch (method) {
      case 'card':
        return <CreditCard className="h-4 w-4" />;
      case 'cash':
        return <span className="text-sm font-medium">💵</span>;
      case 'digital':
        return <span className="text-sm font-medium">📱</span>;
      default:
        return <CreditCard className="h-4 w-4" />;
    }
  };

  return (
    <Card className="card-interactive animate-fade-in">
      <CardContent className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <h3 className="font-semibold text-lg">{expense.description}</h3>
              {expense.aiGenerated && (
                <Badge variant="secondary" className="text-xs">
                  <Brain className="h-3 w-3 mr-1" />
                  AI {Math.round((expense.confidence || 0) * 100)}%
                </Badge>
              )}
            </div>
            <div className="text-2xl font-bold text-primary">
              ${expense.amount.toFixed(2)}
            </div>
          </div>
          
          <div className="flex gap-2">
            {onEdit && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => onEdit(expense)}
                className="h-8 w-8"
              >
                <Edit className="h-4 w-4" />
              </Button>
            )}
            {onDelete && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => onDelete(expense.id)}
                className="h-8 w-8 text-destructive hover:text-destructive"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <Badge variant="outline" className="font-medium">
              {expense.category}
            </Badge>
            {expense.isRecurring && (
              <Badge variant="secondary">
                <Repeat className="h-3 w-3 mr-1" />
                Recurring
              </Badge>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              {formatDate(expense.date)}
            </div>
            
            <div className="flex items-center gap-2">
              {getPaymentMethodIcon(expense.paymentMethod)}
              <span className="capitalize">{expense.paymentMethod}</span>
            </div>
            
            {expense.location && (
              <div className="flex items-center gap-2 sm:col-span-2">
                <MapPin className="h-4 w-4" />
                {expense.location}
              </div>
            )}
          </div>

          {expense.tags.length > 0 && (
            <div className="flex flex-wrap gap-1 pt-2">
              {expense.tags.map((tag, index) => (
                <Badge key={index} variant="outline" className="text-xs">
                  {tag}
                </Badge>
              ))}
            </div>
          )}

          {expense.receipt && (
            <div className="flex items-center gap-2 pt-2 text-sm text-muted-foreground">
              <Receipt className="h-4 w-4" />
              <span>Receipt available</span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}