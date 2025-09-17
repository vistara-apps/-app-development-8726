import React, { useState } from 'react';
import AppHeader from './components/AppHeader';
import Sidebar from './components/Sidebar';
import TemplateLibrary from './components/TemplateLibrary';
import GuidedSetupWizard from './components/GuidedSetupWizard';
import PricingOptimizer from './components/PricingOptimizer';
import CustomerRetention from './components/CustomerRetention';
import AIInsights from './components/AIInsights';
import { useBusinessModel } from './hooks/useBusinessModel';
import { getTemplateById } from './data/templates';

function App() {
  // User state (simplified for demo)
  const [user, setUser] = useState(null);
  const [activeSection, setActiveSection] = useState('templates');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  
  // Business model management
  const {
    businessModels,
    currentModel,
    createBusinessModel,
    updateBusinessModel,
    saveBusinessModel,
  } = useBusinessModel();

  // Demo login/logout
  const handleLogin = () => {
    setUser({
      id: '1',
      email: 'demo@example.com',
      subscriptionTier: 'Pro',
      createdAt: new Date().toISOString()
    });
  };

  const handleLogout = () => {
    setUser(null);
  };

  // Template selection
  const handleSelectTemplate = (template) => {
    const newModel = createBusinessModel(template.id);
    
    // Pre-populate with template data
    updateBusinessModel({
      name: `My ${template.name}`,
      description: template.description,
      targetAudience: template.targetAudience,
      valueProposition: template.valueProposition,
      revenueStreams: template.revenueStreams,
      costStructure: template.costStructure,
      pricingTiers: template.pricingTiers,
      retentionStrategies: template.retentionStrategies,
    });
    
    setActiveSection('wizard');
  };

  // Business model updates
  const handleModelUpdate = (updates) => {
    updateBusinessModel(updates);
  };

  const handleModelSave = () => {
    saveBusinessModel();
  };

  // Start from scratch
  const handleStartFromScratch = () => {
    createBusinessModel();
    setActiveSection('wizard');
  };

  const renderContent = () => {
    if (!user) {
      return (
        <div className="min-h-screen bg-gradient-to-br from-bg to-accent/5 flex items-center justify-center">
          <div className="max-w-4xl mx-auto text-center space-y-8 px-6">
            <div className="space-y-4">
              <h1 className="text-5xl font-bold text-textPrimary">
                Build and optimize your business model in minutes
              </h1>
              <p className="text-xl text-textSecondary max-w-2xl mx-auto">
                AI-powered platform that helps solo founders and builders create, 
                refine, and optimize their business models with expert templates and insights.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
              <div className="bg-surface p-6 rounded-xl shadow-card">
                <div className="text-accent text-3xl mb-3">🎯</div>
                <h3 className="font-semibold text-textPrimary mb-2">Template Library</h3>
                <p className="text-sm text-textSecondary">
                  Pre-built models for SaaS, e-commerce, creator economy, and more
                </p>
              </div>
              
              <div className="bg-surface p-6 rounded-xl shadow-card">
                <div className="text-accent text-3xl mb-3">🧠</div>
                <h3 className="font-semibold text-textPrimary mb-2">AI-Powered Insights</h3>
                <p className="text-sm text-textSecondary">
                  Get personalized recommendations and optimization strategies
                </p>
              </div>
              
              <div className="bg-surface p-6 rounded-xl shadow-card">
                <div className="text-accent text-3xl mb-3">📈</div>
                <h3 className="font-semibold text-textPrimary mb-2">Pricing Optimizer</h3>
                <p className="text-sm text-textSecondary">
                  Test and optimize pricing strategies for maximum revenue
                </p>
              </div>
            </div>
          </div>
        </div>
      );
    }

    switch (activeSection) {
      case 'templates':
        return (
          <div className="p-6 space-y-6">
            <TemplateLibrary onSelectTemplate={handleSelectTemplate} />
            <div className="text-center">
              <button
                onClick={handleStartFromScratch}
                className="text-accent hover:text-accent/80 text-sm font-medium"
              >
                Or start from scratch →
              </button>
            </div>
          </div>
        );

      case 'wizard':
        return (
          <div className="p-6">
            <GuidedSetupWizard
              template={currentModel?.templateId ? getTemplateById(currentModel.templateId) : null}
              businessModel={currentModel}
              onUpdate={handleModelUpdate}
              onSave={handleModelSave}
            />
          </div>
        );

      case 'pricing':
        return (
          <div className="p-6">
            <PricingOptimizer
              businessModel={currentModel}
              onUpdate={handleModelUpdate}
            />
          </div>
        );

      case 'retention':
        return (
          <div className="p-6">
            <CustomerRetention
              businessModel={currentModel}
              onUpdate={handleModelUpdate}
            />
          </div>
        );

      case 'ai-insights':
        return (
          <div className="p-6">
            <AIInsights businessModel={currentModel} />
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-bg">
      <AppHeader
        user={user}
        onLogin={handleLogin}
        onLogout={handleLogout}
      />
      
      {user && (
        <div className="flex">
          <Sidebar
            activeSection={activeSection}
            onSectionChange={setActiveSection}
            isCollapsed={sidebarCollapsed}
            onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
          />
          
          <main className="flex-1 min-h-[calc(100vh-4rem)]">
            {renderContent()}
          </main>
        </div>
      )}
    </div>
  );
}

export default App;