import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { AIInsightCard } from '@/components/AIInsightCard';
import { mockInsights } from '@/data/mockData';
import { 
  Brain, 
  Zap, 
  Target, 
  TrendingUp,
  Filter,
  RefreshCw,
  Lightbulb
} from 'lucide-react';

export default function AIInsights() {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [isGenerating, setIsGenerating] = useState(false);

  const filteredInsights = mockInsights.filter(insight => {
    if (selectedFilter === 'all') return true;
    return insight.type === selectedFilter || insight.priority === selectedFilter;
  });

  const handleGenerateInsights = () => {
    setIsGenerating(true);
    // Simulate AI insight generation
    setTimeout(() => {
      setIsGenerating(false);
    }, 3000);
  };

  const insightStats = {
    total: mockInsights.length,
    high: mockInsights.filter(i => i.priority === 'high').length,
    actionable: mockInsights.filter(i => i.actionable).length,
  };

  const filterOptions = [
    { value: 'all', label: 'All Insights', icon: Brain },
    { value: 'high', label: 'High Priority', icon: Zap },
    { value: 'budget-alert', label: 'Budget Alerts', icon: Target },
    { value: 'spending-pattern', label: 'Patterns', icon: TrendingUp },
    { value: 'suggestion', label: 'Suggestions', icon: Lightbulb },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto p-6">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
            <div>
              <h1 className="text-4xl font-bold mb-2 flex items-center gap-3">
                <Brain className="h-10 w-10 text-primary" />
                AI Insights
              </h1>
              <p className="text-muted-foreground">
                Intelligent analysis of your spending patterns and personalized recommendations.
              </p>
            </div>
            
            <Button 
              onClick={handleGenerateInsights}
              disabled={isGenerating}
              variant="secondary"
            >
              {isGenerating ? (
                <>
                  <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Brain className="h-4 w-4 mr-2" />
                  Generate New Insights
                </>
              )}
            </Button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-6">
            <Card className="card-elevated animate-fade-in">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Insights</CardTitle>
                <Brain className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-primary">{insightStats.total}</div>
                <p className="text-xs text-muted-foreground">AI-generated recommendations</p>
              </CardContent>
            </Card>

            <Card className="card-elevated animate-fade-in">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">High Priority</CardTitle>
                <Zap className="h-4 w-4 text-destructive" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-destructive">{insightStats.high}</div>
                <p className="text-xs text-muted-foreground">Require immediate attention</p>
              </CardContent>
            </Card>

            <Card className="card-elevated animate-fade-in">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Actionable</CardTitle>
                <Target className="h-4 w-4 text-secondary" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-secondary">{insightStats.actionable}</div>
                <p className="text-xs text-muted-foreground">You can take action on</p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-6">
          {filterOptions.map((option) => {
            const Icon = option.icon;
            return (
              <Button
                key={option.value}
                variant={selectedFilter === option.value ? "default" : "outline"}
                onClick={() => setSelectedFilter(option.value)}
                className="flex items-center gap-2"
              >
                <Icon className="h-4 w-4" />
                {option.label}
              </Button>
            );
          })}
        </div>

        {/* Insights Grid */}
        {filteredInsights.length === 0 ? (
          <div className="text-center py-12">
            <Brain className="h-12 w-12 mx-auto mb-4 text-muted-foreground opacity-50" />
            <h3 className="text-lg font-semibold mb-2">No insights found</h3>
            <p className="text-muted-foreground mb-4">
              Try adjusting your filters or generate new insights.
            </p>
            <Button onClick={handleGenerateInsights}>
              <Brain className="h-4 w-4 mr-2" />
              Generate Insights
            </Button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
              {filteredInsights.map((insight) => (
                <AIInsightCard
                  key={insight.id}
                  insight={insight}
                  onDismiss={(id) => {
                    console.log('Dismiss insight:', id);
                    // Handle dismiss logic here
                  }}
                  onAction={(insight) => {
                    console.log('Take action on insight:', insight);
                    // Handle action logic here
                  }}
                />
              ))}
            </div>

            {/* AI Learning Section */}
            <Card className="card-elevated animate-slide-up">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="h-5 w-5" />
                  How AI Insights Work
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div className="p-4 rounded-lg bg-muted/50">
                    <TrendingUp className="h-8 w-8 text-primary mb-2" />
                    <h4 className="font-semibold mb-2">Pattern Recognition</h4>
                    <p className="text-sm text-muted-foreground">
                      AI analyzes your spending patterns to identify trends and anomalies in your financial behavior.
                    </p>
                  </div>
                  
                  <div className="p-4 rounded-lg bg-muted/50">
                    <Target className="h-8 w-8 text-secondary mb-2" />
                    <h4 className="font-semibold mb-2">Budget Optimization</h4>
                    <p className="text-sm text-muted-foreground">
                      Get personalized recommendations to optimize your budget allocation and reduce unnecessary expenses.
                    </p>
                  </div>
                  
                  <div className="p-4 rounded-lg bg-muted/50">
                    <Lightbulb className="h-8 w-8 text-accent mb-2" />
                    <h4 className="font-semibold mb-2">Smart Suggestions</h4>
                    <p className="text-sm text-muted-foreground">
                      Receive actionable suggestions to improve your financial health based on your spending habits.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </>
        )}
      </div>
    </div>
  );
}