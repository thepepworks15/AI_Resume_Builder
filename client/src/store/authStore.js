import { create } from 'zustand';
import { registerUser, loginUser, getMe, updateProfile } from '../api/auth.api';
import { logoutServer } from '../api/session.api';

const useAuthStore = create((set) => ({
  user: null,
  token: localStorage.getItem('token'),
  isLoading: !!localStorage.getItem('token'),
  error: null,

  login: async (email, password) => {
    set({ isLoading: true, error: null });
    try {
      const { data } = await loginUser({ email, password });
      localStorage.setItem('token', data.token);
      localStorage.setItem('sessionId', data.sessionId);
      set({ user: data.user, token: data.token, isLoading: false });
      return data;
    } catch (err) {
      const message = err.response?.data?.message || 'Login failed.';
      set({ error: message, isLoading: false });
      throw new Error(message);
    }
  },

  register: async (name, email, password) => {
    set({ isLoading: true, error: null });
    try {
      const { data } = await registerUser({ name, email, password });
      localStorage.setItem('token', data.token);
      localStorage.setItem('sessionId', data.sessionId);
      set({ user: data.user, token: data.token, isLoading: false });
      return data;
    } catch (err) {
      const message = err.response?.data?.message || 'Registration failed.';
      set({ error: message, isLoading: false });
      throw new Error(message);
    }
  },

  fetchMe: async () => {
    const token = localStorage.getItem('token');
    if (!token) { set({ isLoading: false }); return; }
    set({ isLoading: true });
    try {
      const { data } = await getMe();
      set({ user: data.user, isLoading: false });
    } catch {
      localStorage.removeItem('token');
      localStorage.removeItem('sessionId');
      set({ user: null, token: null, isLoading: false });
    }
  },

  updateUser: async (updates) => {
    try {
      const { data } = await updateProfile(updates);
      set({ user: data.user });
    } catch (err) {
      throw new Error(err.response?.data?.message || 'Update failed.');
    }
  },

  logout: async () => {
    try {
      await logoutServer();
    } catch {
      // If server call fails, still clear client state
    }
    localStorage.removeItem('token');
    localStorage.removeItem('sessionId');
    set({ user: null, token: null, error: null });
  },

  clearError: () => set({ error: null }),
}));

export default useAuthStore;
