import api from './axios';

export const getSessions = () => api.get('/sessions');
export const revokeSession = (id) => api.delete(`/sessions/${id}`);
export const revokeAllOtherSessions = () => api.delete('/sessions');
export const logoutServer = () => api.post('/auth/logout');
