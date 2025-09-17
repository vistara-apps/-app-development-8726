import React, { useState } from 'react';
import Card from './Card';
import Button from './Button';
import InputGroup from './InputGroup';
import Input from './Input';
import { useAI } from '../hooks/useAI';
import { DollarSign, TrendingUp, Users, Zap } from 'lucide-react';

const PricingOptimizer = ({ businessModel, onUpdate }) => {
  const [pricingTiers, setPricingTiers] = useState(
    businessModel?.pricingTiers || [
      { name: 'Basic', price: 29, features: ['Basic features', 'Email support'] },
    ]
  );
  const [testResults, setTestResults] = useState(null);
  const [marketContext, setMarketContext] = useState('');
  const { optimizePricing, isLoading } = useAI();

  const addPricingTier = () => {
    setPricingTiers([...pricingTiers, { name: '', price: 0, features: [''] }]);
  };

  const updateTier = (index, field, value) => {
    const newTiers = [...pricingTiers];
    if (field === 'features') {
      newTiers[index][field] = value.split(',').map(f => f.trim()).filter(Boolean);
    } else {
      newTiers[index][field] = value;
    }
    setPricingTiers(newTiers);
    onUpdate({ pricingTiers: newTiers });
  };

  const removeTier = (index) => {
    const newTiers = pricingTiers.filter((_, i) => i !== index);
    setPricingTiers(newTiers);
    onUpdate({ pricingTiers: newTiers });
  };

  const runPricingOptimization = async () => {
    const results = await optimizePricing(pricingTiers, marketContext);
    setTestResults(results);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-semibold text-textPrimary">Pricing Strategy Optimizer</h2>
        <p className="text-textSecondary">
          Design and test optimal pricing tiers for your business
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Current Pricing Configuration */}
        <div className="space-y-6">
          <Card className="p-6">
            <h3 className="text-lg font-semibold text-textPrimary mb-4">
              Current Pricing Tiers
            </h3>
            
            <div className="space-y-4">
              {pricingTiers.map((tier, index) => (
                <Card key={index} variant="default" className="p-4">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <InputGroup label="Tier Name" className="flex-1 mr-3">
                        <Input
                          placeholder="e.g., Professional"
                          value={tier.name}
                          onChange={(e) => updateTier(index, 'name', e.target.value)}
                        />
                      </InputGroup>
                      
                      <InputGroup label="Price ($)" className="w-24">
                        <Input
                          type="number"
                          placeholder="29"
                          value={tier.price}
                          onChange={(e) => updateTier(index, 'price', parseFloat(e.target.value) || 0)}
                        />
                      </InputGroup>
                      
                      {pricingTiers.length > 1 && (
                        <Button
                          variant="destructive"
                          size="sm"
                          className="ml-2"
                          onClick={() => removeTier(index)}
                        >
                          Remove
                        </Button>
                      )}
                    </div>
                    
                    <InputGroup 
                      label="Features (comma-separated)"
                      helperText="List the features included in this tier"
                    >
                      <textarea
                        placeholder="e.g., Advanced analytics, Priority support, API access"
                        value={tier.features?.join(', ') || ''}
                        onChange={(e) => updateTier(index, 'features', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent h-20 resize-none"
                      />
                    </InputGroup>
                  </div>
                </Card>
              ))}
              
              <Button variant="outline" onClick={addPricingTier} className="w-full">
                Add Pricing Tier
              </Button>
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="text-lg font-semibold text-textPrimary mb-4">
              Market Context
            </h3>
            
            <InputGroup 
              label="Market Information"
              helperText="Provide context about your market, competitors, and target customers"
            >
              <textarea
                placeholder="e.g., B2B SaaS market, competing with tools like Slack and Asana, targeting SMBs..."
                value={marketContext}
                onChange={(e) => setMarketContext(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent h-24 resize-none"
              />
            </InputGroup>
            
            <Button
              variant="primary"
              onClick={runPricingOptimization}
              disabled={isLoading || pricingTiers.length === 0}
              className="w-full mt-4"
            >
              {isLoading ? (
                'Analyzing...'
              ) : (
                <>
                  <Zap size={16} className="mr-2" />
                  Optimize Pricing
                </>
              )}
            </Button>
          </Card>
        </div>

        {/* Optimization Results */}
        <div className="space-y-6">
          {testResults ? (
            <>
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-textPrimary mb-4 flex items-center">
                  <TrendingUp size={20} className="mr-2 text-accent" />
                  Optimization Recommendations
                </h3>
                
                <div className="space-y-3">
                  {testResults.recommendations?.map((rec, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0" />
                      <p className="text-sm text-textPrimary">{rec}</p>
                    </div>
                  ))}
                </div>
              </Card>

              <Card className="p-6">
                <h3 className="text-lg font-semibold text-textPrimary mb-4 flex items-center">
                  <DollarSign size={20} className="mr-2 text-accent" />
                  Suggested Pricing Tiers
                </h3>
                
                <div className="space-y-3">
                  {testResults.suggestedTiers?.map((tier, index) => (
                    <div key={index} className="bg-gray-50 p-3 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium text-textPrimary">{tier.name}</span>
                        <span className="text-lg font-semibold text-accent">
                          ${tier.price}{tier.price > 0 ? '/mo' : ''}
                        </span>
                      </div>
                      <div className="text-sm text-textSecondary">
                        {tier.features?.join(', ')}
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              <Card className="p-6">
                <h3 className="text-lg font-semibold text-textPrimary mb-4 flex items-center">
                  <Users size={20} className="mr-2 text-accent" />
                  Testing Strategy
                </h3>
                
                <p className="text-sm text-textPrimary">
                  {testResults.testingStrategy}
                </p>
              </Card>
            </>
          ) : (
            <Card className="p-8 text-center">
              <div className="space-y-4">
                <DollarSign size={48} className="mx-auto text-gray-300" />
                <h3 className="text-lg font-semibold text-textSecondary">
                  No optimization results yet
                </h3>
                <p className="text-sm text-textSecondary">
                  Configure your pricing tiers and market context, then click "Optimize Pricing" to get AI-powered recommendations.
                </p>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default PricingOptimizer;