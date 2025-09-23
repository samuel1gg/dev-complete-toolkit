import { AIInsight } from '@/types/expense';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Brain, 
  TrendingUp, 
  AlertTriangle, 
  Lightbulb,
  ArrowRight,
  X
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface AIInsightCardProps {
  insight: AIInsight;
  onDismiss?: (id: string) => void;
  onAction?: (insight: AIInsight) => void;
}

export function AIInsightCard({ insight, onDismiss, onAction }: AIInsightCardProps) {
  const getInsightIcon = (type: string) => {
    switch (type) {
      case 'spending-pattern':
        return <TrendingUp className="h-5 w-5" />;
      case 'budget-alert':
        return <AlertTriangle className="h-5 w-5" />;
      case 'suggestion':
        return <Lightbulb className="h-5 w-5" />;
      case 'trend':
        return <TrendingUp className="h-5 w-5" />;
      default:
        return <Brain className="h-5 w-5" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'destructive';
      case 'medium':
        return 'warning';
      case 'low':
        return 'secondary';
      default:
        return 'secondary';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <Card className={cn(
      "card-interactive relative",
      insight.priority === 'high' && "border-destructive/50",
      insight.priority === 'medium' && "border-accent/50"
    )}>
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className={cn(
              "p-2 rounded-lg",
              insight.priority === 'high' && "bg-destructive/10 text-destructive",
              insight.priority === 'medium' && "bg-accent/10 text-accent-foreground",
              insight.priority === 'low' && "bg-secondary/10 text-secondary-foreground"
            )}>
              {getInsightIcon(insight.type)}
            </div>
            <div>
              <h3 className="font-semibold text-lg">{insight.title}</h3>
              <div className="flex items-center gap-2 mt-1">
                <Badge variant={getPriorityColor(insight.priority)}>
                  {insight.priority.toUpperCase()}
                </Badge>
                <span className="text-sm text-muted-foreground">
                  {formatDate(insight.date)}
                </span>
              </div>
            </div>
          </div>

          {onDismiss && (
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onDismiss(insight.id)}
              className="h-8 w-8"
            >
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>

        <p className="text-muted-foreground mb-4 leading-relaxed">
          {insight.description}
        </p>

        {insight.actionable && onAction && (
          <Button
            onClick={() => onAction(insight)}
            variant="outline"
            className="w-full sm:w-auto"
          >
            Take Action
            <ArrowRight className="h-4 w-4 ml-2" />
          </Button>
        )}
      </CardContent>
    </Card>
  );
}