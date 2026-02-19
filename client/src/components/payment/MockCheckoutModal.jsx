import { useState } from 'react';
import { HiOutlineCreditCard, HiOutlineCheck } from 'react-icons/hi';
import GlassModal from '../ui/GlassModal';
import GlassButton from '../ui/GlassButton';
import GlassInput from '../ui/GlassInput';
import usePaymentStore from '../../store/paymentStore';

export default function MockCheckoutModal() {
  const { showCheckoutModal, closeCheckout, selectedPlan, isProcessing, processPayment } = usePaymentStore();
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(null);

  const handlePay = async () => {
    setError(null);
    try {
      await processPayment(selectedPlan);
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        closeCheckout();
      }, 2000);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleClose = () => {
    setSuccess(false);
    setError(null);
    closeCheckout();
  };

  return (
    <GlassModal isOpen={showCheckoutModal} onClose={handleClose} title="Complete Payment">
      {success ? (
        <div className="text-center py-8 animate-fade-in">
          <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center mx-auto mb-4">
            <HiOutlineCheck className="w-8 h-8 text-emerald-400" />
          </div>
          <h3 className="text-lg font-semibold text-white">Payment Successful!</h3>
          <p className="text-white/50 text-sm mt-1">Your plan has been upgraded to {selectedPlan}.</p>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="p-3 bg-white/5 rounded-xl flex items-center justify-between">
            <span className="text-white/70 text-sm">Plan: <span className="font-semibold text-white capitalize">{selectedPlan}</span></span>
            <span className="text-white font-bold">{selectedPlan === 'pro' ? '$9/mo' : '$19/mo'}</span>
          </div>

          {error && (
            <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm">{error}</div>
          )}

          <GlassInput label="Card Number" placeholder="4242 4242 4242 4242" defaultValue="4242 4242 4242 4242" />
          <div className="grid grid-cols-2 gap-3">
            <GlassInput label="Expiry" placeholder="12/28" defaultValue="12/28" />
            <GlassInput label="CVC" placeholder="123" defaultValue="123" />
          </div>
          <GlassInput label="Name on Card" placeholder="John Doe" defaultValue="Test User" />

          <p className="text-white/30 text-[10px] text-center">This is a mock payment. No real charges will be made.</p>

          <GlassButton onClick={handlePay} loading={isProcessing} className="w-full" size="lg">
            <HiOutlineCreditCard className="w-5 h-5" />
            Pay Now
          </GlassButton>
        </div>
      )}
    </GlassModal>
  );
}
