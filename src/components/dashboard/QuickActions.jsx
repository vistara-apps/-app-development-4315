import React from 'react';
import { Zap, BookOpen, DollarSign, Share2 } from 'lucide-react';

const QuickActions = ({ onValidateIdea }) => {
  const actions = [
    {
      icon: Zap,
      title: 'Validate Idea',
      description: 'Get instant market validation',
      action: onValidateIdea,
      primary: true
    },
    {
      icon: BookOpen,
      title: 'Browse Templates',
      description: 'Explore proven outlines',
      action: () => console.log('Browse templates')
    },
    {
      icon: DollarSign,
      title: 'Buy Credits',
      description: 'Get more validations',
      action: () => console.log('Buy credits')
    },
    {
      icon: Share2,
      title: 'Share Results',
      description: 'Export your findings',
      action: () => console.log('Share results')
    }
  ];

  return (
    <div className="bg-surface rounded-xl p-6 border border-border">
      <h3 className="text-lg font-semibold text-text mb-4">Quick Actions</h3>
      
      <div className="space-y-3">
        {actions.map((action, index) => (
          <button
            key={index}
            onClick={action.action}
            className={`w-full flex items-center space-x-3 p-3 rounded-lg border transition-all duration-200 text-left group ${
              action.primary 
                ? 'bg-gradient-to-r from-primary/10 to-accent/10 border-primary/30 hover:border-primary/50' 
                : 'bg-surface-elevated border-border hover:border-primary/30'
            }`}
          >
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
              action.primary 
                ? 'bg-gradient-to-r from-primary to-accent' 
                : 'bg-text-muted/10'
            }`}>
              <action.icon className={`w-5 h-5 ${action.primary ? 'text-white' : 'text-text-muted'}`} />
            </div>
            <div className="flex-1">
              <div className="font-medium text-text group-hover:text-primary transition-colors">
                {action.title}
              </div>
              <div className="text-text-muted text-sm">{action.description}</div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;