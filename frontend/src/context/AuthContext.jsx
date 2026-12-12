import { createContext, useContext, useEffect, useState } from 'react';
import api, { message } from '../services/api';
const Ctx = createContext();
export const useAuth = () => useContext(Ctx);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(!sessionStorage.getItem('token'));
  const [toast, setToast] = useState('');
  useEffect(() => { if (!ready) api.get('/auth/me').then((r) => setUser(r.data.data)).catch(() => {}).finally(() => setReady(true)); }, []);
  const notify = (t) => { setToast(t); setTimeout(() => setToast(''), 3500); };
  // Runs an API action and reports the outcome; returns false on failure
  const run = async (fn, ok) => { try { await fn(); if (ok) notify(ok); return true; } catch (e) { notify(message(e)); return false; } };
  const signIn = ({ user, token }) => { sessionStorage.setItem('token', token); setUser(user); };
  const logout = () => { sessionStorage.removeItem('token'); setUser(null); };
  return <Ctx.Provider value={{ user, setUser, ready, signIn, logout, run }}>
    {children}
    {toast && <div role="status" className="fixed bottom-4 right-4 z-50 max-w-sm rounded-lg bg-slate-900 px-4 py-3 text-sm text-white">{toast}</div>}
  </Ctx.Provider>;
}
