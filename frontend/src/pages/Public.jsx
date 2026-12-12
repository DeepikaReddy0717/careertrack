import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { Form } from '../components/UI';

export const Landing = () => <div className="mx-auto max-w-2xl space-y-4 p-8 text-center">
  <h1 className="text-4xl font-bold text-indigo-700">CareerTrack</h1>
  <p>Manage job applications, interviews, follow-ups and progress in one place.</p>
  <Link className="btn" to="/register">Register</Link> <Link className="btn alt" to="/login">Login</Link>
</div>;

export function AuthPage({ register }) {
  const [v, set] = useState({});
  const { user, signIn, run } = useAuth();
  if (user) return <Navigate to="/dashboard" />;
  const fields = [...(register ? [['name', 'Name', 'text', true]] : []), ['email', 'Email', 'email', true], ['password', 'Password', register ? 'password' : 'password', true]];
  return <div className="mx-auto max-w-lg space-y-3 p-4">
    <h1 className="text-2xl font-bold">{register ? 'Create account' : 'Login'}</h1>
    <Form fields={fields} values={v} onChange={set} submit={register ? 'Register' : 'Login'} onSubmit={() => run(async () => signIn((await api.post(`/auth/${register ? 'register' : 'login'}`, v)).data.data))} />
    <Link className="text-indigo-700" to={register ? '/login' : '/register'}>{register ? 'Have an account? Login' : 'New here? Register'}</Link>
  </div>;
}
