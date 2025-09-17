import React from 'react';
import { Check } from 'lucide-react';

const Stepper = ({ 
  steps, 
  currentStep, 
  variant = 'horizontal',
  className = '' 
}) => {
  const isHorizontal = variant === 'horizontal';
  
  return (
    <div className={`${isHorizontal ? 'flex items-center' : 'space-y-4'} ${className}`}>
      {steps.map((step, index) => {
        const stepNumber = index + 1;
        const isActive = stepNumber === currentStep;
        const isCompleted = stepNumber < currentStep;
        const isLast = index === steps.length - 1;
        
        return (
          <div key={index} className={`flex ${isHorizontal ? 'items-center' : 'items-start space-x-3'}`}>
            <div className={`flex items-center ${isHorizontal ? 'space-x-2' : ''}`}>
              <div className={`
                flex items-center justify-center w-8 h-8 rounded-full border-2 transition-colors
                ${isCompleted 
                  ? 'bg-accent border-accent text-white' 
                  : isActive 
                    ? 'border-accent text-accent bg-accent/10' 
                    : 'border-gray-300 text-gray-500'
                }
              `}>
                {isCompleted ? (
                  <Check size={16} />
                ) : (
                  <span className="text-sm font-medium">{stepNumber}</span>
                )}
              </div>
              
              {!isHorizontal && (
                <div className="ml-1">
                  <h3 className={`text-sm font-medium ${isActive ? 'text-textPrimary' : 'text-textSecondary'}`}>
                    {step.title}
                  </h3>
                  {step.description && (
                    <p className="text-xs text-textSecondary mt-1">
                      {step.description}
                    </p>
                  )}
                </div>
              )}
            </div>
            
            {isHorizontal && !isLast && (
              <div className={`flex-1 h-0.5 mx-4 ${isCompleted ? 'bg-accent' : 'bg-gray-300'}`} />
            )}
            
            {isHorizontal && (
              <span className={`text-sm ${isActive ? 'text-textPrimary font-medium' : 'text-textSecondary'}`}>
                {step.title}
              </span>
            )}
            
            {!isHorizontal && !isLast && (
              <div className={`w-0.5 h-6 ml-4 ${isCompleted ? 'bg-accent' : 'bg-gray-300'}`} />
            )}
          </div>
        );
      })}
    </div>
  );
};

export default Stepper;