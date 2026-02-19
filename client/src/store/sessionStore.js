import { create } from 'zustand';
import * as sessionApi from '../api/session.api';

const useSessionStore = create((set) => ({
  sessions: [],
  isLoading: false,
  isRevoking: false,
  error: null,

  fetchSessions: async () => {
    set({ isLoading: true, error: null });
    try {
      const { data } = await sessionApi.getSessions();
      set({ sessions: data.sessions, isLoading: false });
    } catch (err) {
      set({
        error: err.response?.data?.message || 'Failed to load sessions.',
        isLoading: false,
      });
    }
  },

  revokeSession: async (id) => {
    set({ isRevoking: true });
    try {
      await sessionApi.revokeSession(id);
      set((state) => ({
        sessions: state.sessions.filter((s) => s._id !== id),
        isRevoking: false,
      }));
    } catch (err) {
      set({
        error: err.response?.data?.message || 'Failed to revoke session.',
        isRevoking: false,
      });
      throw err;
    }
  },

  revokeAllOther: async () => {
    set({ isRevoking: true });
    try {
      await sessionApi.revokeAllOtherSessions();
      set((state) => ({
        sessions: state.sessions.filter((s) => s.isCurrent),
        isRevoking: false,
      }));
    } catch (err) {
      set({
        error: err.response?.data?.message || 'Failed to revoke sessions.',
        isRevoking: false,
      });
      throw err;
    }
  },

  clearError: () => set({ error: null }),
}));

export default useSessionStore;
