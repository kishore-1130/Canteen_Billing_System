import React, { useState } from 'react';
import { 
  ShieldCheck, Lock, CreditCard, Smartphone, 
  CheckCircle2, AlertCircle, Banknote, ChevronRight 
} from 'lucide-react';

const PaymentPage = ({ totalAmount, onPaymentSuccess, onCancel }) => {
  // States: IDLE -> METHOD_SELECTED -> PROCESSING -> SUCCESS / FAILED
  const [step, setStep] = useState('IDLE');
  const [selectedMethod, setSelectedMethod] = useState(null);

  const processPayment = (method) => {
    setSelectedMethod(method);
    setStep('PROCESSING');
    
    // Simulate professional gateway latency and verification
    setTimeout(() => {
      // 90% Success rate simulation for a professional demo feel
      const isSuccessful = Math.random() > 0.1; 
      if (isSuccessful) {
        setStep('SUCCESS');
        setTimeout(() => onPaymentSuccess(), 1500); // Auto-redirect to receipt
      } else {
        setStep('FAILED');
      }
    }, 2500);
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-in fade-in">
      <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden transform transition-all">
        
        {/* Header: Amount Display */}
        <div className="bg-indigo-600 p-8 text-white text-center relative">
          <p className="text-indigo-100 text-xs font-black uppercase tracking-widest mb-1">Secure Transaction</p>
          <h2 className="text-4xl font-black">₹{totalAmount.toFixed(2)}</h2>
          <ShieldCheck size={24} className="absolute top-4 right-4 text-indigo-300 opacity-50" />
        </div>

        <div className="p-6">
          {/* Step 1: Selection UI */}
          {step === 'IDLE' && (
            <div className="space-y-3">
              <p className="text-gray-400 text-[10px] font-bold uppercase tracking-tighter mb-4">Select Payment Method</p>
              
              <PaymentOption 
                icon={<Smartphone className="text-indigo-600" />} 
                title="UPI (GPay, PhonePe, Paytm)" 
                onClick={() => processPayment('UPI')} 
              />
              <PaymentOption 
                icon={<CreditCard className="text-indigo-600" />} 
                title="Cards (Debit/Credit)" 
                onClick={() => processPayment('CARD')} 
              />
              <PaymentOption 
                icon={<Banknote className="text-indigo-600" />} 
                title="Net Banking" 
                onClick={() => processPayment('NETBANK')} 
              />

              <button 
                onClick={onCancel}
                className="w-full mt-4 text-gray-400 text-xs font-bold hover:text-red-500 transition-colors py-2"
              >
                Cancel and return to Canteen
              </button>
            </div>
          )}

          {/* Step 2: Processing UI */}
          {step === 'PROCESSING' && (
            <div className="text-center py-10">
              <div className="w-16 h-16 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin mx-auto mb-6"></div>
              <h3 className="text-xl font-bold text-gray-800">Verifying with Bank</h3>
              <p className="text-gray-500 text-sm mt-2">Processing via {selectedMethod}... <br/> Please do not close this window.</p>
            </div>
          )}

          {/* Step 3: Success UI */}
          {step === 'SUCCESS' && (
            <div className="text-center py-10 animate-in zoom-in">
              <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 size={40} className="text-green-600" />
              </div>
              <h3 className="text-2xl font-black text-gray-800">Payment Verified</h3>
              <p className="text-gray-500">Updating your order in the canteen system...</p>
            </div>
          )}

          {/* Step 4: Failure UI */}
          {step === 'FAILED' && (
            <div className="text-center py-10 animate-in slide-in-from-bottom-4">
              <div className="bg-red-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <AlertCircle size={40} className="text-red-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-800">Transaction Failed</h3>
              <p className="text-gray-500 text-sm mt-2 mb-6">Your bank declined the request.</p>
              <button 
                onClick={() => setStep('IDLE')}
                className="bg-gray-900 text-white px-8 py-3 rounded-xl font-bold text-sm"
              >
                Try Another Method
              </button>
            </div>
          )}
        </div>

        {/* Professional Trust Footer */}
        <div className="bg-gray-50 p-4 border-t border-gray-100 flex items-center justify-center gap-4">
          <div className="flex items-center gap-1 opacity-40">
            <Lock size={10} />
            <span className="text-[10px] font-black uppercase tracking-widest">256-bit SSL Encryption</span>
          </div>
          <div className="h-3 w-px bg-gray-200"></div>
          <div className="flex items-center gap-1 opacity-40">
            <ShieldCheck size={10} />
            <span className="text-[10px] font-black uppercase tracking-widest">Zoropay Verified</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// Sub-component for clean code
const PaymentOption = ({ icon, title, onClick }) => (
  <button 
    onClick={onClick}
    className="w-full flex items-center justify-between p-4 border-2 border-gray-50 rounded-2xl hover:border-indigo-600 hover:bg-indigo-50/30 transition-all group"
  >
    <div className="flex items-center gap-4">
      <div className="bg-gray-50 p-2 rounded-xl group-hover:bg-white transition-colors">
        {icon}
      </div>
      <span className="font-bold text-gray-700 text-sm">{title}</span>
    </div>
    <ChevronRight size={18} className="text-gray-300 group-hover:text-indigo-600 group-hover:translate-x-1 transition-all" />
  </button>
);

export default PaymentPage;