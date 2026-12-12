const colors = { Applied: 'bg-blue-100 text-blue-800', Shortlisted: 'bg-violet-100 text-violet-800', Interview: 'bg-amber-100 text-amber-800', Selected: 'bg-green-100 text-green-800', Rejected: 'bg-red-100 text-red-800' };
export const Badge = ({ s }) => <span className={`rounded-full px-2 py-0.5 text-xs ${colors[s] || 'bg-slate-100'}`}>{s}</span>;
export const Empty = ({ text }) => <p className="card text-center text-slate-500">{text}</p>;
export const State = ({ q, children }) => q.loading ? <div className="h-32 animate-pulse rounded-xl bg-slate-200" /> : q.error ? <Empty text={q.error} /> : children;
export const Title = ({ children }) => <h1 className="text-2xl font-bold">{children}</h1>;
// fields: [name, label, type or options array, required]
export function Form({ fields, values, onChange, onSubmit, submit = 'Save' }) {
  return <form className="card grid gap-3 sm:grid-cols-2" onSubmit={(e) => { e.preventDefault(); onSubmit(); }}>
    {fields.map(([n, label, type = 'text', required]) => {
      const p = { className: 'input', required, value: values[n] ?? '', onChange: (e) => onChange({ ...values, [n]: e.target.value }) };
      return <label key={n} className="text-sm">{label}
        {Array.isArray(type) ? <select {...p}><option value="">Select</option>{type.map((o) => <option key={o.value || o} value={o.value || o}>{o.label || o}</option>)}</select>
          : type === 'textarea' ? <textarea {...p} rows="3" />
          : <input {...p} type={type} minLength={type === 'password' && n !== 'currentPassword' ? 8 : undefined} />}
      </label>;
    })}
    <button className="btn sm:col-span-2">{submit}</button>
  </form>;
}
