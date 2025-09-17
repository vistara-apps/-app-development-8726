import React from 'react';
import Button from './Button';
import { Building2, User } from 'lucide-react';

const AppHeader = ({ user, onLogin, onLogout, variant = 'default' }) => {
  const isTransparent = variant === 'transparent';
  
  return (
    <header className={`${isTransparent ? 'bg-transparent' : 'bg-surface border-b border-gray-200'} sticky top-0 z-40`}>
      <div className="max-w-6xl mx-auto px-5">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3">
            <Building2 size={32} className="text-accent" />
            <div>
              <h1 className="text-xl font-bold text-textPrimary">BizModelAI</h1>
              <p className="text-xs text-textSecondary">Build and optimize your business model</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            {user ? (
              <div className="flex items-center space-x-3">
                <span className="text-sm text-textSecondary">
                  Welcome, {user.email}
                </span>
                <span className="text-xs bg-accent/10 text-accent px-2 py-1 rounded-md">
                  {user.subscriptionTier}
                </span>
                <Button variant="ghost" size="sm" onClick={onLogout}>
                  <User size={16} className="mr-1" />
                  Logout
                </Button>
              </div>
            ) : (
              <Button onClick={onLogin}>
                Get Started
              </Button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default AppHeader;