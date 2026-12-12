import { useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import useFetch from '../hooks/useFetch';
import { useAuth } from '../context/AuthContext';
import { State, Title, Empty, Form } from '../components/UI';
import { day } from '../utils/format';

export function Interviews() {
  const { run } = useAuth();
  const q = useFetch('/interviews');
  const apps = useFetch('/applications?limit=100');
  const [v, set] = useState(null);
  const options = (apps.data || []).map((a) => ({ value: a._id, label: `${a.companyName} - ${a.jobTitle}` }));
  const fields = [['applicationId', 'Application', options, true], ['roundName', 'Round', 'text', true], ['interviewDate', 'Date', 'date', true], ['interviewTime', 'Time', 'time', true], ['interviewMode', 'Mode', ['Online', 'In person', 'Phone']], ['meetingLink', 'Meeting link', 'url'], ['interviewerName', 'Interviewer'], ['status', 'Status', ['Scheduled', 'Completed', 'Cancelled']], ['notes', 'Notes', 'textarea']];
  const save = async () => {
    const data = { ...v, status: v.status || 'Scheduled' };
    if (await run(() => (v._id ? api.put(`/interviews/${v._id}`, data) : api.post('/interviews', data)), 'Saved')) { set(null); q.reload(); }
  };
  const remove = async (id) => { if (confirm('Delete this interview?')) { await run(() => api.delete(`/interviews/${id}`), 'Deleted'); q.reload(); } };
  const group = (title, list) => <><h2 className="font-semibold">{title}</h2>{list.length ? list.map((i) => <div key={i._id} className="card flex flex-wrap items-center justify-between gap-2">
    <span><b>{i.applicationId?.companyName}</b> {i.roundName}, {day(i.interviewDate)} {i.interviewTime} ({i.status}) {i.meetingLink && <a className="text-indigo-700" href={i.meetingLink} target="_blank" rel="noreferrer">Join</a>}</span>
    <span><button className="btn alt" onClick={() => set({ ...i, applicationId: i.applicationId?._id, interviewDate: day(i.interviewDate) })}>Edit</button> <button className="btn alt" onClick={() => remove(i._id)}>Delete</button></span>
  </div>) : <Empty text="Nothing here." />}</>;
  const today = new Date().toISOString().slice(0, 10);
  const upcoming = (i) => i.status === 'Scheduled' && day(i.interviewDate) >= today;
  return <><div className="flex justify-between"><Title>Interviews</Title><button className="btn" onClick={() => set(v ? null : {})}>{v ? 'Close' : 'Schedule'}</button></div>
    {v && <Form fields={fields} values={v} onChange={set} onSubmit={save} />}
    <State q={q}>{q.data && <>{group('Upcoming', q.data.filter(upcoming))}{group('Completed and past', q.data.filter((i) => !upcoming(i)))}</>}</State></>;
}

export function Followups() {
  const { run } = useAuth();
  const q = useFetch('/followups');
  const done = async (id) => { await run(() => api.put(`/applications/${id}`, { followUpDate: null }), 'Follow-up cleared'); q.reload(); };
  return <><Title>Follow-ups</Title><p className="text-sm">Set a date and notes on an application to add a reminder.</p><State q={q}>{q.data && ['overdue', 'upcoming'].map((k) => <section key={k} className="space-y-2"><h2 className="font-semibold capitalize">{k}</h2>
    {q.data[k].length ? q.data[k].map((a) => <div key={a._id} className="card flex justify-between gap-2"><span><Link className="text-indigo-700" to={`/applications/${a._id}/edit`}>{a.companyName}</Link> {day(a.followUpDate)} {a.notes}</span><button className="btn alt" onClick={() => done(a._id)}>Done</button></div>) : <Empty text={`No ${k} follow-ups.`} />}</section>)}</State></>;
}

export function Profile() {
  const { user, setUser, logout, run } = useAuth();
  const [p, setP] = useState({ name: user.name });
  const [pw, setPw] = useState({});
  return <><Title>Profile</Title><p>{user.email}</p>
    <Form fields={[['name', 'Name', 'text', true]]} values={p} onChange={setP} onSubmit={() => run(async () => setUser((await api.put('/auth/profile', p)).data.data), 'Profile updated')} />
    <Form fields={[['currentPassword', 'Current password', 'password', true], ['newPassword', 'New password', 'password', true]]} values={pw} onChange={setPw} submit="Change password" onSubmit={async () => { if (await run(() => api.put('/auth/change-password', pw), 'Password changed')) setPw({}); }} />
    <button className="btn alt" onClick={logout}>Logout</button></>;
}
