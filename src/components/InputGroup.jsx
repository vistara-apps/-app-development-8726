import React from 'react';

const InputGroup = ({ 
  label, 
  helperText, 
  children, 
  variant = 'default',
  className = '' 
}) => {
  return (
    <div className={`space-y-2 ${className}`}>
      {label && (
        <label className="block text-sm font-medium text-textPrimary">
          {label}
        </label>
      )}
      {children}
      {helperText && (
        <p className="text-sm text-textSecondary">
          {helperText}
        </p>
      )}
    </div>
  );
};

export default InputGroup;