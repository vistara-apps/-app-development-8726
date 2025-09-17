import React, { useState } from 'react';
import Card from './Card';
import Button from './Button';
import { useAI } from '../hooks/useAI';
import { 
  Brain, 
  Lightbulb, 
  TrendingUp, 
  Target, 
  DollarSign,
  Users,
  Loader2
} from 'lucide-react';

const AIInsights = ({ businessModel }) => {
  const [insights, setInsights] = useState(null);
  const { generateBusinessModelSuggestions, isLoading } = useAI();

  const generateInsights = async () => {
    if (!businessModel) return;
    
    const aiInsights = await generateBusinessModelSuggestions(businessModel);
    setInsights(aiInsights);
  };

  const insightCategories = [
    {
      key: 'valuePropositionImprovements',
      title: 'Value Proposition Improvements',
      icon: Target,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      key: 'revenueStreamIdeas',
      title: 'Revenue Stream Ideas',
      icon: DollarSign,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      key: 'retentionStrategies',
      title: 'Retention Strategies',
      icon: Users,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    }
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-semibold text-textPrimary">AI-Powered Business Insights</h2>
        <p className="text-textSecondary">
          Get personalized recommendations to optimize your business model
        </p>
      </div>

      {!businessModel && (
        <Card className="p-8 text-center">
          <Brain size={48} className="mx-auto text-gray-300 mb-4" />
          <h3 className="text-lg font-semibold text-textSecondary mb-2">
            No Business Model Found
          </h3>
          <p className="text-sm text-textSecondary">
            Create a business model first to get AI-powered insights and recommendations.
          </p>
        </Card>
      )}

      {businessModel && !insights && (
        <Card className="p-8 text-center">
          <div className="space-y-4">
            <Brain size={48} className="mx-auto text-accent" />
            <h3 className="text-lg font-semibold text-textPrimary">
              Ready to Analyze Your Business Model
            </h3>
            <p className="text-sm text-textSecondary max-w-md mx-auto">
              Our AI will analyze your business model and provide personalized recommendations 
              for improvement across value proposition, revenue streams, and customer retention.
            </p>
            <Button
              variant="primary"
              onClick={generateInsights}
              disabled={isLoading}
              className="mt-4"
            >
              {isLoading ? (
                <>
                  <Loader2 size={16} className="mr-2 animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Brain size={16} className="mr-2" />
                  Generate AI Insights
                </>
              )}
            </Button>
          </div>
        </Card>
      )}

      {insights && (
        <div className="space-y-6">
          {/* Insights Overview */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {insightCategories.map(category => {
              const Icon = category.icon;
              const categoryInsights = insights[category.key] || [];
              
              return (
                <Card key={category.key} className="p-4">
                  <div className="flex items-center space-x-3 mb-3">
                    <div className={`p-2 rounded-lg ${category.bgColor}`}>
                      <Icon size={20} className={category.color} />
                    </div>
                    <div>
                      <h3 className="font-medium text-textPrimary">{category.title}</h3>
                      <p className="text-sm text-textSecondary">
                        {categoryInsights.length} suggestions
                      </p>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>

          {/* Detailed Insights */}
          <div className="space-y-6">
            {insightCategories.map(category => {
              const Icon = category.icon;
              const categoryInsights = insights[category.key] || [];
              
              if (categoryInsights.length === 0) return null;
              
              return (
                <Card key={category.key} className="p-6">
                  <h3 className="text-lg font-semibold text-textPrimary mb-4 flex items-center">
                    <Icon size={20} className={`mr-2 ${category.color}`} />
                    {category.title}
                  </h3>
                  
                  <div className="space-y-3">
                    {categoryInsights.map((insight, index) => (
                      <div key={index} className="flex items-start space-x-3">
                        <div className="flex-shrink-0 mt-1">
                          <Lightbulb size={16} className="text-accent" />
                        </div>
                        <p className="text-sm text-textPrimary">{insight}</p>
                      </div>
                    ))}
                  </div>
                </Card>
              );
            })}

            {/* Pricing Recommendations */}
            {insights.pricingRecommendations && (
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-textPrimary mb-4 flex items-center">
                  <TrendingUp size={20} className="mr-2 text-accent" />
                  Pricing Optimization
                </h3>
                <p className="text-sm text-textPrimary leading-relaxed">
                  {insights.pricingRecommendations}
                </p>
              </Card>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex justify-center space-x-4">
            <Button
              variant="outline"
              onClick={generateInsights}
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Loader2 size={16} className="mr-2 animate-spin" />
                  Refreshing...
                </>
              ) : (
                'Refresh Insights'
              )}
            </Button>
            
            <Button variant="primary">
              Export Recommendations
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AIInsights;