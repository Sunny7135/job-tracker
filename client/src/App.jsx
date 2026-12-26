import Jobs from './Jobs';
import { useState } from 'react';
import { api } from './api';

export default function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [error, setError] = useState('');

  async function login(e) {
    e.preventDefault();
    try {
      const data = await api('/auth/login', 'POST', Object.fromEntries(new FormData(e.target)));
      localStorage.setItem('token', data.token);
      setToken(data.token);
      setError('');
    } catch (err) {
      setError(err.message);
    }
  }

  function logout() {
    localStorage.removeItem('token');
    setToken(null);
  }

  if (token) return <><button onClick={logout}>Log out</button><Jobs /></>;

  return (
    <form onSubmit={login}>
      <h1>Job Tracker</h1>
      <input name="email" type="email" placeholder="Email" required />
      <input name="password" type="password" placeholder="Password" required />
      <button>Log in</button>
      <p>{error}</p>
    </form>
  );
}