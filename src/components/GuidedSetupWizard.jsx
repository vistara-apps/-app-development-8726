import React, { useState, useEffect } from 'react';
import Stepper from './Stepper';
import Card from './Card';
import Button from './Button';
import InputGroup from './InputGroup';
import Input from './Input';
import { ArrowLeft, ArrowRight, Save } from 'lucide-react';

const GuidedSetupWizard = ({ template, businessModel, onUpdate, onSave }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    targetAudience: '',
    valueProposition: '',
    revenueStreams: '',
    costStructure: '',
    retentionStrategies: '',
  });

  const steps = [
    {
      title: 'Basic Info',
      description: 'Name and describe your business model'
    },
    {
      title: 'Target Market',
      description: 'Define your ideal customers'
    },
    {
      title: 'Value Proposition',
      description: 'What unique value do you provide?'
    },
    {
      title: 'Revenue & Costs',
      description: 'How will you make money and what will it cost?'
    },
    {
      title: 'Retention Strategy',
      description: 'How will you keep customers coming back?'
    }
  ];

  useEffect(() => {
    if (template) {
      setFormData(prev => ({
        ...prev,
        targetAudience: template.targetAudience || '',
        valueProposition: template.valueProposition || '',
        revenueStreams: template.revenueStreams?.join(', ') || '',
        costStructure: template.costStructure?.join(', ') || '',
        retentionStrategies: template.retentionStrategies?.join(', ') || '',
      }));
    }
    
    if (businessModel) {
      setFormData(prev => ({
        ...prev,
        name: businessModel.name || '',
        description: businessModel.description || '',
        targetAudience: businessModel.targetAudience || prev.targetAudience,
        valueProposition: businessModel.valueProposition || prev.valueProposition,
        revenueStreams: businessModel.revenueStreams?.join(', ') || prev.revenueStreams,
        costStructure: businessModel.costStructure?.join(', ') || prev.costStructure,
        retentionStrategies: businessModel.retentionStrategies?.join(', ') || prev.retentionStrategies,
      }));
    }
  }, [template, businessModel]);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Update business model in real-time
    const updates = { [field]: value };
    if (field === 'revenueStreams' || field === 'costStructure' || field === 'retentionStrategies') {
      updates[field] = value.split(',').map(item => item.trim()).filter(Boolean);
    }
    onUpdate(updates);
  };

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return formData.name.trim() && formData.description.trim();
      case 2:
        return formData.targetAudience.trim();
      case 3:
        return formData.valueProposition.trim();
      case 4:
        return formData.revenueStreams.trim() && formData.costStructure.trim();
      case 5:
        return formData.retentionStrategies.trim();
      default:
        return false;
    }
  };

  const handleNext = () => {
    if (canProceed() && currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSave = () => {
    onSave();
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <InputGroup 
              label="Business Model Name"
              helperText="Give your business model a descriptive name"
            >
              <Input
                placeholder="e.g., My SaaS Platform"
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
              />
            </InputGroup>
            
            <InputGroup 
              label="Description"
              helperText="Briefly describe what your business does"
            >
              <textarea
                placeholder="e.g., A project management tool for small teams..."
                value={formData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent h-24 resize-none"
              />
            </InputGroup>
          </div>
        );
        
      case 2:
        return (
          <div className="space-y-6">
            <InputGroup 
              label="Target Audience"
              helperText="Who are your ideal customers? Be specific about demographics, needs, and behaviors."
            >
              <textarea
                placeholder="e.g., Small business owners (10-50 employees) who struggle with project coordination..."
                value={formData.targetAudience}
                onChange={(e) => handleInputChange('targetAudience', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent h-32 resize-none"
              />
            </InputGroup>
          </div>
        );
        
      case 3:
        return (
          <div className="space-y-6">
            <InputGroup 
              label="Value Proposition"
              helperText="What unique value do you provide? What problem do you solve better than anyone else?"
            >
              <textarea
                placeholder="e.g., We help teams complete projects 30% faster through automated workflows and real-time collaboration..."
                value={formData.valueProposition}
                onChange={(e) => handleInputChange('valueProposition', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent h-32 resize-none"
              />
            </InputGroup>
          </div>
        );
        
      case 4:
        return (
          <div className="space-y-6">
            <InputGroup 
              label="Revenue Streams"
              helperText="How will you make money? Separate multiple streams with commas."
            >
              <textarea
                placeholder="e.g., Monthly subscriptions, Annual subscriptions, Premium features, Training services"
                value={formData.revenueStreams}
                onChange={(e) => handleInputChange('revenueStreams', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent h-24 resize-none"
              />
            </InputGroup>
            
            <InputGroup 
              label="Cost Structure"
              helperText="What are your main costs? Separate multiple costs with commas."
            >
              <textarea
                placeholder="e.g., Development costs, Cloud hosting, Customer support, Marketing, Sales team"
                value={formData.costStructure}
                onChange={(e) => handleInputChange('costStructure', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent h-24 resize-none"
              />
            </InputGroup>
          </div>
        );
        
      case 5:
        return (
          <div className="space-y-6">
            <InputGroup 
              label="Customer Retention Strategies"
              helperText="How will you keep customers engaged and reduce churn? Separate multiple strategies with commas."
            >
              <textarea
                placeholder="e.g., Onboarding program, Regular feature updates, Customer success team, Loyalty rewards, Community building"
                value={formData.retentionStrategies}
                onChange={(e) => handleInputChange('retentionStrategies', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent h-32 resize-none"
              />
            </InputGroup>
          </div>
        );
        
      default:
        return null;
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-semibold text-textPrimary">Guided Setup Wizard</h2>
        <p className="text-textSecondary">
          We'll help you build your business model step by step
        </p>
      </div>
      
      <Stepper steps={steps} currentStep={currentStep} />
      
      <Card className="p-8">
        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-semibold text-textPrimary mb-2">
              {steps[currentStep - 1].title}
            </h3>
            <p className="text-textSecondary">
              {steps[currentStep - 1].description}
            </p>
          </div>
          
          {renderStepContent()}
          
          <div className="flex justify-between pt-6">
            <Button
              variant="outline"
              onClick={handlePrevious}
              disabled={currentStep === 1}
            >
              <ArrowLeft size={16} className="mr-2" />
              Previous
            </Button>
            
            <div className="flex space-x-3">
              {currentStep === steps.length ? (
                <Button
                  variant="primary"
                  onClick={handleSave}
                  disabled={!canProceed()}
                >
                  <Save size={16} className="mr-2" />
                  Save Business Model
                </Button>
              ) : (
                <Button
                  variant="primary"
                  onClick={handleNext}
                  disabled={!canProceed()}
                >
                  Next
                  <ArrowRight size={16} className="ml-2" />
                </Button>
              )}
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default GuidedSetupWizard;