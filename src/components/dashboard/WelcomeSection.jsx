import React from 'react';
import { TrendingUp, Target, Users, DollarSign } from 'lucide-react';
import { useUserStore } from '../../store/userStore';

const WelcomeSection = ({ onValidateIdea }) => {
  const { user } = useUserStore();

  const features = [
    {
      icon: TrendingUp,
      title: 'Market Trends',
      description: 'Daily digest of trending opportunities',
      color: 'text-blue-400'
    },
    {
      icon: Target,
      title: 'Validation Score',
      description: 'AI-powered demand analysis',
      color: 'text-green-400'
    },
    {
      icon: Users,
      title: 'Audience Insights',
      description: 'Perfect customer matching',
      color: 'text-purple-400'
    },
    {
      icon: DollarSign,
      title: 'Pricing Strategy',
      description: 'Optimized revenue potential',
      color: 'text-yellow-400'
    }
  ];

  return (
    <div className="bg-surface rounded-xl p-6 lg:p-8 border border-border card-glow">
      <div className="mb-8">
        <h2 className="text-2xl lg:text-3xl font-bold text-text mb-2">
          Welcome back, <span className="gradient-text">Builder</span>
        </h2>
        <p className="text-text-muted text-base lg:text-lg">
          You're in the <strong className="text-warning">{user.niche}</strong> niche. 
          Ready to validate your next big idea?
        </p>
      </div>

      {/* Feature Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {features.map((feature, index) => (
          <div 
            key={index}
            className="p-4 bg-surface-elevated rounded-lg border border-border hover:border-primary/30 transition-all duration-200 group"
          >
            <feature.icon className={`w-6 h-6 ${feature.color} mb-3 group-hover:scale-110 transition-transform`} />
            <h3 className="font-semibold text-text text-sm mb-1">{feature.title}</h3>
            <p className="text-text-muted text-xs leading-relaxed">{feature.description}</p>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="text-center">
        <button
          onClick={onValidateIdea}
          className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-primary to-accent text-white font-semibold rounded-lg hover:opacity-90 transition-all duration-200 shadow-glow hover:shadow-card-hover transform hover:scale-105"
        >
          Start Validation
          <TrendingUp className="w-5 h-5 ml-2" />
        </button>
        <p className="text-text-muted text-sm mt-3">
          {user.scanCredits > 0 ? (
            <>You have <strong className="text-primary">{user.scanCredits}</strong> credit{user.scanCredits !== 1 ? 's' : ''} remaining</>
          ) : (
            <>No credits remaining. <button className="text-primary hover:underline">Purchase more</button></>
          )}
        </p>
      </div>
    </div>
  );
};

export default WelcomeSection;