import { useState } from 'react';
import { NavLink, Navigate, Outlet } from 'react-router-dom';
import { LayoutDashboard, Briefcase, Columns3, Calendar, BarChart3, Bell, User, Menu } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
const links = [['dashboard', LayoutDashboard], ['applications', Briefcase], ['pipeline', Columns3], ['interviews', Calendar], ['analytics', BarChart3], ['followups', Bell], ['profile', User]];
export default function Layout() {
  const { user, ready, logout } = useAuth();
  const [open, setOpen] = useState(false);
  if (!ready) return <p className="p-8">Loading...</p>;
  if (!user) return <Navigate to="/login" replace />;
  return <div className="md:flex min-h-screen">
    <aside className={`${open ? 'block' : 'hidden'} md:block md:w-56 bg-indigo-950 p-3 text-indigo-100`}>
      <b className="block p-2 text-lg">CareerTrack</b>
      {links.map(([to, Icon]) => <NavLink key={to} to={`/${to}`} onClick={() => setOpen(false)} className={({ isActive }) => `flex gap-2 rounded-lg p-2 capitalize ${isActive ? 'bg-indigo-600' : ''}`}><Icon size={18} />{to}</NavLink>)}
    </aside>
    <div className="flex-1 min-w-0">
      <header className="flex items-center justify-between border-b bg-white p-3">
        <button className="md:hidden" aria-label="Menu" onClick={() => setOpen(!open)}><Menu /></button>
        <span className="ml-auto mr-3 text-sm">{user.name}</span><button className="btn alt" onClick={logout}>Logout</button>
      </header>
      <main className="space-y-4 p-4"><Outlet /></main>
    </div>
  </div>;
}
