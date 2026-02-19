import PageWrapper from '../components/layout/PageWrapper';
import Navbar from '../components/layout/Navbar';
import PricingCard from '../components/payment/PricingCard';
import MockCheckoutModal from '../components/payment/MockCheckoutModal';
import useAuthStore from '../store/authStore';
import usePaymentStore from '../store/paymentStore';

export default function PricingPage() {
  const user = useAuthStore((s) => s.user);
  const openCheckout = usePaymentStore((s) => s.openCheckout);
  const currentPlan = user?.subscription?.plan || 'free';

  return (
    <PageWrapper>
      <Navbar />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12 animate-slide-up">
          <h1 className="text-3xl font-bold text-white">Simple Pricing</h1>
          <p className="text-white/40 text-sm mt-2">Choose the plan that fits your needs.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <PricingCard plan="free" current={currentPlan} onSelect={openCheckout} />
          <PricingCard plan="pro" current={currentPlan} onSelect={openCheckout} />
          <PricingCard plan="premium" current={currentPlan} onSelect={openCheckout} />
        </div>
      </div>
      <MockCheckoutModal />
    </PageWrapper>
  );
}
