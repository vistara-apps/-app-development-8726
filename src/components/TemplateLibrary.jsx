import React, { useState } from 'react';
import { businessModelTemplates } from '../data/templates';
import Card from './Card';
import Button from './Button';
import { ArrowRight, Building2, ShoppingCart, Users, Globe } from 'lucide-react';

const TemplateLibrary = ({ onSelectTemplate }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  
  const categories = [
    { id: 'all', name: 'All Templates', icon: Globe },
    { id: 'SaaS', name: 'SaaS', icon: Building2 },
    { id: 'E-commerce', name: 'E-commerce', icon: ShoppingCart },
    { id: 'Creator Economy', name: 'Creator Economy', icon: Users },
    { id: 'Marketplace', name: 'Marketplace', icon: Globe },
    { id: 'Services', name: 'Services', icon: Building2 },
  ];
  
  const filteredTemplates = selectedCategory === 'all' 
    ? businessModelTemplates 
    : businessModelTemplates.filter(template => template.category === selectedCategory);

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-semibold text-textPrimary">Template Library</h2>
        <p className="text-textSecondary">
          Choose from our curated collection of proven business models
        </p>
      </div>
      
      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 justify-center">
        {categories.map(category => {
          const Icon = category.icon;
          return (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                selectedCategory === category.id
                  ? 'bg-accent text-white'
                  : 'bg-gray-100 text-textSecondary hover:bg-gray-200'
              }`}
            >
              <Icon size={16} />
              <span className="text-sm font-medium">{category.name}</span>
            </button>
          );
        })}
      </div>
      
      {/* Templates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTemplates.map(template => (
          <Card key={template.id} className="p-6 hover:shadow-lift transition-shadow">
            <div className="space-y-4">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-semibold text-textPrimary">
                    {template.name}
                  </h3>
                  <span className="text-xs bg-accent/10 text-accent px-2 py-1 rounded-md">
                    {template.category}
                  </span>
                </div>
                <p className="text-sm text-textSecondary">
                  {template.description}
                </p>
              </div>
              
              <div className="space-y-2">
                <div>
                  <span className="text-xs font-medium text-textSecondary">Target Audience:</span>
                  <p className="text-sm text-textPrimary">{template.targetAudience}</p>
                </div>
                
                <div>
                  <span className="text-xs font-medium text-textSecondary">Revenue Streams:</span>
                  <p className="text-sm text-textPrimary">
                    {template.revenueStreams.slice(0, 2).join(', ')}
                    {template.revenueStreams.length > 2 && '...'}
                  </p>
                </div>
              </div>
              
              <Button 
                variant="primary" 
                size="sm" 
                className="w-full"
                onClick={() => onSelectTemplate(template)}
              >
                Use This Template
                <ArrowRight size={16} className="ml-2" />
              </Button>
            </div>
          </Card>
        ))}
      </div>
      
      {filteredTemplates.length === 0 && (
        <div className="text-center py-12">
          <p className="text-textSecondary">No templates found for this category.</p>
        </div>
      )}
    </div>
  );
};

export default TemplateLibrary;