import { create } from 'zustand';
import { mockCheckout, getPaymentStatus, cancelSubscription } from '../api/payment.api';
import useAuthStore from './authStore';

const usePaymentStore = create((set) => ({
  isProcessing: false,
  showCheckoutModal: false,
  selectedPlan: null,

  openCheckout: (plan) => set({ showCheckoutModal: true, selectedPlan: plan }),
  closeCheckout: () => set({ showCheckoutModal: false, selectedPlan: null }),

  processPayment: async (plan) => {
    set({ isProcessing: true });
    try {
      const { data } = await mockCheckout(plan);
      // Update user subscription in auth store
      const user = useAuthStore.getState().user;
      if (user) {
        useAuthStore.setState({
          user: { ...user, subscription: data.subscription },
        });
      }
      set({ isProcessing: false, showCheckoutModal: false, selectedPlan: null });
      return data;
    } catch (err) {
      set({ isProcessing: false });
      throw new Error(err.response?.data?.message || 'Payment failed.');
    }
  },

  cancelPlan: async () => {
    await cancelSubscription();
    const user = useAuthStore.getState().user;
    if (user) {
      useAuthStore.setState({
        user: { ...user, subscription: { plan: 'free', expiresAt: null } },
      });
    }
  },
}));

export default usePaymentStore;
