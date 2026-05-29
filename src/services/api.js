import axios from 'axios';

const API = axios.create({
  baseURL: '/api',
  timeout: 10000,
});

// ── Attractions ──────────────────────────────────────
export const getAttractions = () => API.get('/attractions');
export const getAttractionById = (id) => API.get(`/attractions/${id}`);

// ── Reports ──────────────────────────────────────────
export const getReports = (params = {}) => API.get('/reports', { params });
export const getReportById = (id) => API.get(`/reports/${id}`);
export const createReport = (formData) =>
  API.post('/reports', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
export const updateReportStatus = (id, status) =>
  API.patch(`/reports/${id}/status`, { status });
export const deleteReport = (id) => API.delete(`/reports/${id}`);
export const getReportStats = () => API.get('/reports/stats');

export default API;
