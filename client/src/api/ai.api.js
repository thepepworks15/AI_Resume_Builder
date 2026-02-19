import api from './axios';

export const generateBullets = (data) => api.post('/ai/generate-bullets', data);
export const generateSummary = (data) => api.post('/ai/generate-summary', data);
export const suggestSkills = (data) => api.post('/ai/suggest-skills', data);
export const improveContent = (data) => api.post('/ai/improve-content', data);
export const getAtsScore = (data) => api.post('/ai/ats-score', data);
