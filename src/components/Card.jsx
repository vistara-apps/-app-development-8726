import React from 'react';

const Card = ({ children, variant = 'default', className = '' }) => {
  const baseClasses = 'bg-surface rounded-lg border border-gray-200';
  
  const variants = {
    default: 'shadow-card',
    elevated: 'shadow-lift',
    highlighted: 'shadow-lift border-accent ring-1 ring-accent/20',
  };
  
  return (
    <div className={`${baseClasses} ${variants[variant]} ${className}`}>
      {children}
    </div>
  );
};

export default Card;