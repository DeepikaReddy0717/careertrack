import axios from 'axios';
const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api' });
// The token is kept in sessionStorage only; all records live in MongoDB
api.interceptors.request.use((c) => {
  const t = sessionStorage.getItem('token');
  if (t) c.headers.Authorization = `Bearer ${t}`;
  return c;
});
api.interceptors.response.use((r) => r, (e) => {
  if (e.response?.status === 401 && sessionStorage.getItem('token')) { sessionStorage.removeItem('token'); location.assign('/login'); }
  return Promise.reject(e);
});
export const message = (e) => e.response?.data?.errors?.map((x) => `${x.field}: ${x.message}`).join(', ') || e.response?.data?.message || 'Cannot reach server';
export default api;
