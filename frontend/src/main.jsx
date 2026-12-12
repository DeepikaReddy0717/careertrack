import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Layout from './layouts/Layout';
import { Landing, AuthPage } from './pages/Public';
import { Dashboard, Analytics } from './pages/Dashboard';
import { List, Edit, Details, Pipeline } from './pages/Applications';
import { Interviews, Followups, Profile } from './pages/Tracking';
import './index.css';

createRoot(document.getElementById('root')).render(
  <BrowserRouter><AuthProvider><Routes>
    <Route path="/" element={<Landing />} />
    <Route path="/login" element={<AuthPage key="l" />} />
    <Route path="/register" element={<AuthPage key="r" register />} />
    <Route element={<Layout />}>
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/applications" element={<List />} />
      <Route path="/applications/new" element={<Edit key="new" />} />
      <Route path="/applications/:id" element={<Details />} />
      <Route path="/applications/:id/edit" element={<Edit />} />
      <Route path="/pipeline" element={<Pipeline />} />
      <Route path="/interviews" element={<Interviews />} />
      <Route path="/analytics" element={<Analytics />} />
      <Route path="/followups" element={<Followups />} />
      <Route path="/profile" element={<Profile />} />
    </Route>
    <Route path="*" element={<Navigate to="/" />} />
  </Routes></AuthProvider></BrowserRouter>
);
