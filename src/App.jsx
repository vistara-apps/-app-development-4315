import React, { useState } from 'react';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import ValidationModal from './components/ValidationModal';
import PaymentModal from './components/PaymentModal';
import { useUserStore } from './store/userStore';

function App() {
  const [showValidationModal, setShowValidationModal] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const { user } = useUserStore();

  const handleValidateIdea = () => {
    if (user.scanCredits > 0) {
      setShowValidationModal(true);
    } else {
      setShowPaymentModal(true);
    }
  };

  const handlePaymentSuccess = () => {
    setShowPaymentModal(false);
    setShowValidationModal(true);
  };

  return (
    <div className="min-h-screen bg-bg">
      <Header onValidateIdea={handleValidateIdea} />
      <main>
        <Dashboard onValidateIdea={handleValidateIdea} />
      </main>
      
      {showValidationModal && (
        <ValidationModal onClose={() => setShowValidationModal(false)} />
      )}
      
      {showPaymentModal && (
        <PaymentModal 
          onClose={() => setShowPaymentModal(false)}
          onSuccess={handlePaymentSuccess}
        />
      )}
    </div>
  );
}

export default App;