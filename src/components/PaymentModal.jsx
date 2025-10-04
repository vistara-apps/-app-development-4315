import React from 'react';
import { X, Zap, Check } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

const PaymentModal = ({ onClose, onSuccess }) => {
  const { createSession } = usePaymentContext();

  const plans = [
    {
      name: 'Single Scan',
      price: '$3',
      credits: 1,
      description: 'Perfect for testing one idea',
      popular: false
    },
    {
      name: 'Starter Pack',
      price: '$15',
      credits: 5,
      description: 'Great for exploring multiple concepts',
      popular: true,
      savings: 'Save $0'
    },
    {
      name: 'Power User',
      price: '$40',
      credits: 15,
      description: 'Best value for serious entrepreneurs',
      popular: false,
      savings: 'Save $5'
    }
  ];

  const handlePurchase = async (plan) => {
    try {
      await createSession();
      // Simulate credit addition for demo
      const { addCredits } = useUserStore.getState();
      addCredits(plan.credits);
      onSuccess();
    } catch (error) {
      console.error('Payment failed:', error);
      // In a real app, show error message
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-surface rounded-xl border border-border w-full max-w-2xl">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div>
            <h2 className="text-xl font-semibold text-text">Get More Credits</h2>
            <p className="text-text-muted text-sm">Choose your validation credits package</p>
          </div>
          <button 
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-surface-elevated transition-colors"
          >
            <X className="w-5 h-5 text-text-muted" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {plans.map((plan, index) => (
              <div 
                key={index}
                className={`relative p-6 rounded-lg border transition-all duration-200 ${
                  plan.popular 
                    ? 'border-primary bg-primary/5 ring-2 ring-primary/20' 
                    : 'border-border bg-surface-elevated hover:border-primary/30'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-primary to-accent text-white text-xs font-semibold px-3 py-1 rounded-full">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="text-center mb-6">
                  <h3 className="font-semibold text-text mb-2">{plan.name}</h3>
                  <div className="text-3xl font-bold text-text mb-1">{plan.price}</div>
                  <div className="text-text-muted text-sm">{plan.credits} credit{plan.credits !== 1 ? 's' : ''}</div>
                  {plan.savings && (
                    <div className="text-green-400 text-xs font-medium mt-1">{plan.savings}</div>
                  )}
                </div>

                <div className="text-center mb-6">
                  <p className="text-text-muted text-sm">{plan.description}</p>
                </div>

                <div className="space-y-3 mb-6">
                  <div className="flex items-center space-x-2">
                    <Check className="w-4 h-4 text-green-400" />
                    <span className="text-text-muted text-sm">Instant validation score</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Check className="w-4 h-4 text-green-400" />
                    <span className="text-text-muted text-sm">AI-generated outline</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Check className="w-4 h-4 text-green-400" />
                    <span className="text-text-muted text-sm">Pricing recommendations</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Check className="w-4 h-4 text-green-400" />
                    <span className="text-text-muted text-sm">Export PDF report</span>
                  </div>
                </div>

                <button
                  onClick={() => handlePurchase(plan)}
                  className={`w-full py-3 font-semibold rounded-lg transition-all duration-200 ${
                    plan.popular
                      ? 'bg-gradient-to-r from-primary to-accent text-white hover:opacity-90 shadow-glow'
                      : 'bg-surface border border-border text-text hover:border-primary/30'
                  }`}
                >
                  <Zap className="w-4 h-4 inline-block mr-2" />
                  Buy Now
                </button>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-6 border-t border-border">
            <div className="text-center text-text-muted text-sm">
              <p>Secure payment powered by crypto. Your credits are added instantly.</p>
              <p className="mt-1">No subscription required • Pay only for what you need</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentModal;