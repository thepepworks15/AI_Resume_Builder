import api from './axios';

export const mockCheckout = (plan) => api.post('/payment/checkout', { plan });
export const getPaymentStatus = () => api.get('/payment/status');
export const cancelSubscription = () => api.post('/payment/cancel');
