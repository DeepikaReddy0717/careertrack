import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import api from '../services/api';
import useFetch from '../hooks/useFetch';
import { useAuth } from '../context/AuthContext';
import { State, Title, Badge, Empty, Form } from '../components/UI';
import { STATUSES, day } from '../utils/format';

const FIELDS = [['companyName', 'Company', 'text', true], ['jobTitle', 'Job title', 'text', true], ['location', 'Location'], ['workMode', 'Work mode', ['Remote', 'Hybrid', 'On-site']], ['employmentType', 'Employment type', ['Full-time', 'Part-time', 'Internship', 'Contract']], ['salary', 'Salary / package'], ['jobLink', 'Job link', 'url'], ['applicationDate', 'Application date', 'date'], ['status', 'Status', STATUSES], ['source', 'Source'], ['followUpDate', 'Follow-up date', 'date'], ['jobDescription', 'Job description', 'textarea'], ['notes', 'Notes', 'textarea']];

export function List() {
  const [f, set] = useState({ search: '', status: '', location: '', from: '', to: '', sort: '-applicationDate', page: 1 });
  const q = useFetch(`/applications?${new URLSearchParams(f)}`);
  const put = (k) => (e) => set({ ...f, [k]: e.target.value, page: 1 });
  return <><div className="flex justify-between"><Title>Applications</Title><Link className="btn" to="/applications/new">Add application</Link></div>
    <div className="card grid gap-2 sm:grid-cols-3">
      <input className="input" placeholder="Company or role" value={f.search} onChange={put('search')} />
      <input className="input" placeholder="Location" value={f.location} onChange={put('location')} />
      <select className="input" value={f.status} onChange={put('status')}><option value="">All statuses</option>{STATUSES.map((s) => <option key={s}>{s}</option>)}</select>
      <input className="input" type="date" aria-label="From" value={f.from} onChange={put('from')} />
      <input className="input" type="date" aria-label="To" value={f.to} onChange={put('to')} />
      <select className="input" value={f.sort} onChange={put('sort')}><option value="-applicationDate">Newest</option><option value="applicationDate">Oldest</option><option value="companyName">Company A-Z</option></select>
      <button className="btn alt" onClick={() => set({ search: '', status: '', location: '', from: '', to: '', sort: '-applicationDate', page: 1 })}>Clear filters</button>
    </div>
    <State q={q}>{q.data?.length ? <><div className="card overflow-x-auto"><table className="w-full text-left text-sm"><thead><tr><th>Company</th><th>Role</th><th>Date</th><th>Status</th></tr></thead>
      <tbody>{q.data.map((a) => <tr key={a._id} className="border-t"><td className="py-2"><Link className="text-indigo-700" to={`/applications/${a._id}`}>{a.companyName}</Link></td><td>{a.jobTitle}</td><td>{day(a.applicationDate)}</td><td><Badge s={a.status} /></td></tr>)}</tbody></table></div>
      <div className="flex items-center gap-3"><button className="btn alt" disabled={f.page <= 1} onClick={() => set({ ...f, page: f.page - 1 })}>Previous</button>Page {f.page} of {q.pagination.pages}<button className="btn alt" disabled={f.page >= q.pagination.pages} onClick={() => set({ ...f, page: f.page + 1 })}>Next</button></div></>
      : <Empty text="No applications match." />}</State></>;
}

export function Edit() {
  const { id } = useParams();
  const nav = useNavigate();
  const { run } = useAuth();
  const [v, set] = useState({});
  useEffect(() => { if (id) run(async () => { const a = (await api.get(`/applications/${id}`)).data.data; set({ ...a, applicationDate: day(a.applicationDate), followUpDate: day(a.followUpDate) }); }); }, [id]);
  const save = async () => {
    const data = { ...v, followUpDate: v.followUpDate || null };
    ['workMode', 'status', 'applicationDate'].forEach((k) => { if (!data[k]) delete data[k]; });
    if (await run(() => (id ? api.put(`/applications/${id}`, data) : api.post('/applications', data)), 'Saved')) nav('/applications');
  };
  return <><Title>{id ? 'Edit' : 'Add'} application</Title><Form fields={FIELDS} values={v} onChange={set} onSubmit={save} /></>;
}

export function Details() {
  const { id } = useParams();
  const nav = useNavigate();
  const { run } = useAuth();
  const q = useFetch(`/applications/${id}`);
  const remove = async () => { if (confirm('Delete this application and its interviews?') && (await run(() => api.delete(`/applications/${id}`), 'Deleted'))) nav('/applications'); };
  return <State q={q}>{q.data && <><Title>{q.data.companyName}</Title>
    <dl className="card grid gap-3 sm:grid-cols-2">{FIELDS.map(([k, label, type]) => <div key={k}><dt className="text-sm text-slate-500">{label}</dt><dd className="whitespace-pre-wrap break-words">{(type === 'date' ? day(q.data[k]) : q.data[k]) || '-'}</dd></div>)}</dl>
    <p className="text-sm">Last updated {day(q.data.lastUpdated)}</p>
    <Link className="btn" to="edit">Edit</Link> <button className="btn alt" onClick={remove}>Delete</button></>}</State>;
}

export function Pipeline() {
  const { run } = useAuth();
  const q = useFetch('/applications?limit=100');
  const move = async (id, status) => { await run(() => api.put(`/applications/${id}`, { status }), `Moved to ${status}`); q.reload(); };
  return <><Title>Pipeline</Title><p className="text-sm text-slate-500">Shows the 100 most recent applications.</p><State q={q}>
    <div className="grid gap-3 md:grid-cols-5">{STATUSES.map((s) => <section key={s} className="space-y-2"><Badge s={s} />
      {q.data?.filter((a) => a.status === s).map((a) => <div key={a._id} className="card"><b>{a.companyName}</b><p className="text-sm">{a.jobTitle}</p>
        <select aria-label="Move to" className="input mt-2" value={s} onChange={(e) => move(a._id, e.target.value)}>{STATUSES.map((x) => <option key={x}>{x}</option>)}</select></div>)}
    </section>)}</div></State></>;
}
