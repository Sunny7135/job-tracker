import { useEffect, useState } from 'react';
import { api } from './api';

const STATUSES = ['Applied', 'Interview', 'Offer', 'Rejected'];

export default function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [editing, setEditing] = useState(null);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('');
  const [error, setError] = useState('');

  const load = () => api('/applications').then(setJobs).catch((e) => setError(e.message));
  useEffect(() => { load(); }, []);

  // runs an API call, then refreshes the list
  async function run(path, method, body) {
    try {
      await api(path, method, body);
      setError('');
      await load();
      return true;
    } catch (e) {
      setError(e.message);
      return false;
    }
  }

  async function save(e) {
    e.preventDefault();
    const form = e.target;
    const data = Object.fromEntries(new FormData(form));
    const path = editing ? `/applications/${editing._id}` : '/applications';
    if (await run(path, editing ? 'PUT' : 'POST', data)) {
      setEditing(null);
      form.reset();
    }
  }

  const shown = jobs.filter((j) =>
    (!filter || j.status === filter) &&
    `${j.company} ${j.role}`.toLowerCase().includes(search.toLowerCase()));
    const today = new Date().toLocaleDateString('en-CA'); // local YYYY-MM-DD
  const tomorrow = new Date(Date.now() + 86400000).toLocaleDateString('en-CA');
  const reminders = jobs.filter((j) =>
    j.followUpDate && j.followUpDate.slice(0, 10) <= tomorrow && j.status !== 'Rejected');
  return (
    <div>
      <h1>My applications</h1>
            {reminders.length > 0 && (
        <p>Follow up due by tomorrow: {reminders.map((j) => j.company).join(', ')}</p>
      )}
      <form key={editing?._id ?? 'new'} onSubmit={save}>
        <input name="company" placeholder="Company" defaultValue={editing?.company} required />
        <input name="role" placeholder="Role" defaultValue={editing?.role} required />
        <select name="status" defaultValue={editing?.status}>
          {STATUSES.map((s) => <option key={s}>{s}</option>)}
        </select>
        <input name="followUpDate" type="date" defaultValue={editing?.followUpDate?.slice(0, 10)} />
        <input name="notes" placeholder="Notes" maxLength="500" defaultValue={editing?.notes} />
        <button>{editing ? 'Save changes' : 'Add job'}</button>
        {editing && <button type="button" onClick={() => setEditing(null)}>Cancel</button>}
      </form>

      <p>{error}</p>
      <input placeholder="Search company or role" value={search} onChange={(e) => setSearch(e.target.value)} />
      <select value={filter} onChange={(e) => setFilter(e.target.value)}>
        <option value="">All statuses</option>
        {STATUSES.map((s) => <option key={s}>{s}</option>)}
      </select>

      {shown.length === 0 && <p>No applications to show.</p>}
      <ul>
        {shown.map((j) => (
          <li key={j._id}>
            <b>{j.company}</b>, {j.role} ({j.status})
            {j.followUpDate && ` Follow up: ${j.followUpDate.slice(0, 10)}`}
            {j.followUpDate?.slice(0, 10) <= today && ' (due)'}
            {j.notes && <div>{j.notes}</div>}
            <button onClick={() => setEditing(j)}>Edit</button>
            <button onClick={() => window.confirm('Delete this job?') && run(`/applications/${j._id}`, 'DELETE')}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}