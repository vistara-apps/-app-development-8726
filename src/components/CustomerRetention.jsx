import React, { useState } from 'react';
import Card from './Card';
import Button from './Button';
import InputGroup from './InputGroup';
import Input from './Input';
import { 
  Users, 
  Heart, 
  Gift, 
  MessageCircle, 
  TrendingUp, 
  Mail,
  Star,
  Target
} from 'lucide-react';

const CustomerRetention = ({ businessModel, onUpdate }) => {
  const [retentionStrategies, setRetentionStrategies] = useState(
    businessModel?.retentionStrategies || []
  );
  const [loyaltyProgram, setLoyaltyProgram] = useState({
    name: '',
    description: '',
    rewards: [],
    tiers: []
  });
  const [engagementMetrics, setEngagementMetrics] = useState({
    emailOpenRate: '',
    customerSatisfaction: '',
    churnRate: '',
    lifetimeValue: ''
  });

  const retentionTactics = [
    {
      icon: Mail,
      title: 'Email Marketing',
      description: 'Regular newsletters, product updates, and personalized content',
      category: 'Communication'
    },
    {
      icon: Gift,
      title: 'Loyalty Rewards',
      description: 'Points system, exclusive discounts, and member benefits',
      category: 'Incentives'
    },
    {
      icon: MessageCircle,
      title: 'Community Building',
      description: 'User forums, social groups, and peer-to-peer support',
      category: 'Engagement'
    },
    {
      icon: Star,
      title: 'Customer Success',
      description: 'Dedicated support, onboarding, and success management',
      category: 'Support'
    },
    {
      icon: TrendingUp,
      title: 'Product Improvements',
      description: 'Regular updates, feature requests, and user feedback integration',
      category: 'Product'
    },
    {
      icon: Target,
      title: 'Personalization',
      description: 'Customized experiences, recommendations, and content',
      category: 'Experience'
    }
  ];

  const addRetentionStrategy = (tactic) => {
    const newStrategy = {
      id: Date.now().toString(),
      title: tactic.title,
      description: tactic.description,
      category: tactic.category,
      status: 'planned'
    };
    
    const updatedStrategies = [...retentionStrategies, newStrategy];
    setRetentionStrategies(updatedStrategies);
    onUpdate({ retentionStrategies: updatedStrategies });
  };

  const updateStrategy = (id, updates) => {
    const updatedStrategies = retentionStrategies.map(strategy =>
      strategy.id === id ? { ...strategy, ...updates } : strategy
    );
    setRetentionStrategies(updatedStrategies);
    onUpdate({ retentionStrategies: updatedStrategies });
  };

  const removeStrategy = (id) => {
    const updatedStrategies = retentionStrategies.filter(strategy => strategy.id !== id);
    setRetentionStrategies(updatedStrategies);
    onUpdate({ retentionStrategies: updatedStrategies });
  };

  const updateEngagementMetric = (metric, value) => {
    setEngagementMetrics(prev => ({ ...prev, [metric]: value }));
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-semibold text-textPrimary">Customer Retention Tools</h2>
        <p className="text-textSecondary">
          Build strategies to keep customers engaged and reduce churn
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Retention Strategies */}
        <div className="space-y-6">
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-textPrimary mb-4 flex items-center">
              <Heart size={20} className="mr-2 text-accent" />
              Your Retention Strategies
            </h3>
            
            {retentionStrategies.length > 0 ? (
              <div className="space-y-3">
                {retentionStrategies.map((strategy) => (
                  <Card key={strategy.id} variant="default" className="p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <h4 className="font-medium text-textPrimary">{strategy.title}</h4>
                          <span className="text-xs bg-accent/10 text-accent px-2 py-1 rounded-md">
                            {strategy.category}
                          </span>
                        </div>
                        <p className="text-sm text-textSecondary mb-3">{strategy.description}</p>
                        
                        <select
                          value={strategy.status}
                          onChange={(e) => updateStrategy(strategy.id, { status: e.target.value })}
                          className="text-xs border border-gray-300 rounded px-2 py-1"
                        >
                          <option value="planned">Planned</option>
                          <option value="in-progress">In Progress</option>
                          <option value="implemented">Implemented</option>
                        </select>
                      </div>
                      
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => removeStrategy(strategy.id)}
                      >
                        Remove
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              <p className="text-textSecondary text-center py-4">
                No retention strategies added yet. Choose from the tactics below.
              </p>
            )}
          </Card>

          <Card className="p-6">
            <h3 className="text-lg font-semibold text-textPrimary mb-4">
              Engagement Metrics
            </h3>
            
            <div className="grid grid-cols-2 gap-4">
              <InputGroup label="Email Open Rate (%)">
                <Input
                  type="number"
                  placeholder="25"
                  value={engagementMetrics.emailOpenRate}
                  onChange={(e) => updateEngagementMetric('emailOpenRate', e.target.value)}
                />
              </InputGroup>
              
              <InputGroup label="Customer Satisfaction (1-10)">
                <Input
                  type="number"
                  placeholder="8"
                  min="1"
                  max="10"
                  value={engagementMetrics.customerSatisfaction}
                  onChange={(e) => updateEngagementMetric('customerSatisfaction', e.target.value)}
                />
              </InputGroup>
              
              <InputGroup label="Monthly Churn Rate (%)">
                <Input
                  type="number"
                  placeholder="5"
                  value={engagementMetrics.churnRate}
                  onChange={(e) => updateEngagementMetric('churnRate', e.target.value)}
                />
              </InputGroup>
              
              <InputGroup label="Customer Lifetime Value ($)">
                <Input
                  type="number"
                  placeholder="500"
                  value={engagementMetrics.lifetimeValue}
                  onChange={(e) => updateEngagementMetric('lifetimeValue', e.target.value)}
                />
              </InputGroup>
            </div>
          </Card>
        </div>

        {/* Retention Tactics Library */}
        <div className="space-y-6">
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-textPrimary mb-4 flex items-center">
              <Users size={20} className="mr-2 text-accent" />
              Retention Tactics Library
            </h3>
            
            <div className="space-y-3">
              {retentionTactics.map((tactic, index) => {
                const Icon = tactic.icon;
                const isAdded = retentionStrategies.some(strategy => strategy.title === tactic.title);
                
                return (
                  <Card key={index} variant="default" className="p-4">
                    <div className="flex items-start space-x-3">
                      <div className="flex-shrink-0">
                        <Icon size={20} className="text-accent" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium text-textPrimary">{tactic.title}</h4>
                        <p className="text-sm text-textSecondary mt-1">{tactic.description}</p>
                        <span className="text-xs bg-gray-100 text-textSecondary px-2 py-1 rounded-md mt-2 inline-block">
                          {tactic.category}
                        </span>
                      </div>
                      <Button
                        variant={isAdded ? "outline" : "primary"}
                        size="sm"
                        onClick={() => !isAdded && addRetentionStrategy(tactic)}
                        disabled={isAdded}
                      >
                        {isAdded ? 'Added' : 'Add'}
                      </Button>
                    </div>
                  </Card>
                );
              })}
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="text-lg font-semibold text-textPrimary mb-4">
              Loyalty Program Designer
            </h3>
            
            <div className="space-y-4">
              <InputGroup label="Program Name">
                <Input
                  placeholder="e.g., VIP Club"
                  value={loyaltyProgram.name}
                  onChange={(e) => setLoyaltyProgram(prev => ({ ...prev, name: e.target.value }))}
                />
              </InputGroup>
              
              <InputGroup label="Program Description">
                <textarea
                  placeholder="Describe your loyalty program benefits..."
                  value={loyaltyProgram.description}
                  onChange={(e) => setLoyaltyProgram(prev => ({ ...prev, description: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent h-20 resize-none"
                />
              </InputGroup>
              
              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="text-sm font-medium text-textPrimary mb-2">Suggested Rewards:</h4>
                <ul className="text-sm text-textSecondary space-y-1">
                  <li>• 10% off next purchase after 5 orders</li>
                  <li>• Free shipping for premium members</li>
                  <li>• Early access to new features</li>
                  <li>• Birthday month special offers</li>
                  <li>• Referral bonuses</li>
                </ul>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default CustomerRetention;