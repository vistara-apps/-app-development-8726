import React from 'react';
import { 
  LayoutTemplate, 
  Workflow, 
  DollarSign, 
  Users, 
  Brain,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

const Sidebar = ({ 
  activeSection, 
  onSectionChange, 
  variant = 'default', 
  isCollapsed = false,
  onToggleCollapse 
}) => {
  const menuItems = [
    { id: 'templates', label: 'Template Library', icon: LayoutTemplate },
    { id: 'wizard', label: 'Guided Setup', icon: Workflow },
    { id: 'pricing', label: 'Pricing Optimizer', icon: DollarSign },
    { id: 'retention', label: 'Customer Retention', icon: Users },
    { id: 'ai-insights', label: 'AI Insights', icon: Brain },
  ];

  return (
    <aside className={`bg-surface border-r border-gray-200 transition-all duration-300 ${isCollapsed ? 'w-16' : 'w-64'}`}>
      <div className="p-4">
        <div className="flex items-center justify-between mb-6">
          {!isCollapsed && (
            <h2 className="text-lg font-semibold text-textPrimary">Features</h2>
          )}
          <button
            onClick={onToggleCollapse}
            className="p-1 hover:bg-gray-100 rounded-md transition-colors"
          >
            {isCollapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
          </button>
        </div>
        
        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => onSectionChange(item.id)}
                className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                  isActive 
                    ? 'bg-accent text-white' 
                    : 'text-textSecondary hover:bg-gray-100 hover:text-textPrimary'
                }`}
                title={isCollapsed ? item.label : ''}
              >
                <Icon size={20} />
                {!isCollapsed && <span className="text-sm font-medium">{item.label}</span>}
              </button>
            );
          })}
        </nav>
      </div>
    </aside>
  );
};

export default Sidebar;