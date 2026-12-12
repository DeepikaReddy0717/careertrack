import { Link } from 'react-router-dom';
import { ResponsiveContainer, BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import useFetch from '../hooks/useFetch';
import { State, Title, Badge, Empty } from '../components/UI';
import { day } from '../utils/format';

const Card = ({ label, value }) => <div className="card"><p className="text-sm text-slate-500">{label}</p><p className="text-2xl font-bold">{value}</p></div>;
const Box = ({ title, children }) => <div className="card"><h2 className="mb-2 font-semibold">{title}</h2>{children}</div>;
const COLORS = { Applied: '#3b82f6', Shortlisted: '#8b5cf6', Interview: '#f59e0b', Selected: '#22c55e', Rejected: '#ef4444' };

function Charts({ trend }) {
  const q = useFetch('/dashboard/charts');
  return <State q={q}>{q.data && (q.data.monthly.length ? <div className="grid gap-4 lg:grid-cols-2">
    <Box title={trend ? 'Application trend' : 'Monthly applications'}><ResponsiveContainer height={240}>
      {trend ? <LineChart data={q.data.monthly}><XAxis dataKey="month" /><YAxis allowDecimals={false} /><Tooltip /><Line dataKey="count" stroke="#4f46e5" /></LineChart>
        : <BarChart data={q.data.monthly}><XAxis dataKey="month" /><YAxis allowDecimals={false} /><Tooltip /><Bar dataKey="count" fill="#4f46e5" /></BarChart>}
    </ResponsiveContainer></Box>
    <Box title="Status distribution"><ResponsiveContainer height={240}><PieChart><Pie data={q.data.status} dataKey="count" nameKey="status">{q.data.status.map((s) => <Cell key={s.status} fill={COLORS[s.status]} />)}</Pie><Tooltip /><Legend /></PieChart></ResponsiveContainer></Box>
  </div> : <Empty text="Add applications to see charts." />)}</State>;
}

export function Dashboard() {
  const q = useFetch('/dashboard/stats');
  const d = q.data;
  return <><Title>Dashboard</Title><State q={q}>{d && <>
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4"><Card label="Total" value={d.total} />{Object.entries(d.counts).map(([k, v]) => <Card key={k} label={k} value={v} />)}<Card label="Success rate" value={`${d.successRate}%`} /></div>
    <Charts />
    <div className="grid gap-4 lg:grid-cols-3">
      <Box title="Recent applications">{d.recent.map((a) => <Link key={a._id} to={`/applications/${a._id}`} className="flex justify-between py-1">{a.companyName}<Badge s={a.status} /></Link>)}</Box>
      <Box title="Upcoming interviews">{d.upcoming.length ? d.upcoming.map((i) => <p key={i._id}>{i.applicationId?.companyName}: {i.roundName}, {day(i.interviewDate)}</p>) : 'None scheduled'}</Box>
      <Box title="Follow-up reminders">{d.reminders.length ? d.reminders.map((a) => <p key={a._id}>{a.companyName}: {day(a.followUpDate)}</p>) : 'None set'}</Box>
    </div>
  </>}</State></>;
}

export function Analytics() {
  const q = useFetch('/dashboard/stats');
  return <><Title>Analytics</Title><State q={q}>{q.data && <div className="grid gap-3 sm:grid-cols-3">
    <Card label="Interview rate" value={`${q.data.interviewRate}%`} /><Card label="Interview to selection" value={`${q.data.conversionRate}%`} /><Card label="Selection rate" value={`${q.data.successRate}%`} />
  </div>}</State><Charts trend /></>;
}
