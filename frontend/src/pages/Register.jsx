import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { setUser } from '../store/authSlice';

export default function Register() {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    role: 'user', // Matches common user/artist role schemas
  });
  const [error, setError] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await api.post('/auth/register', formData);
      if (res.data.user) dispatch(setUser(res.data.user));
      navigate(res.data.user ? '/' : '/login');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center p-4">
      <form onSubmit={handleSubmit} className="w-full max-w-md bg-zinc-900 p-8 rounded-2xl space-y-5">
        <h1 className="text-2xl font-bold text-center">Sign up to start listening</h1>
        {error && <p className="text-sm text-red-400 text-center">{error}</p>}
        <input
          type="text"
          placeholder="Username"
          value={formData.username}
          onChange={(e) => setFormData({ ...formData, username: e.target.value })}
          className="w-full p-3 rounded bg-zinc-800 border border-zinc-700"
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          className="w-full p-3 rounded bg-zinc-800 border border-zinc-700"
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={formData.password}
          onChange={(e) => setFormData({ ...formData, password: e.target.value })}
          className="w-full p-3 rounded bg-zinc-800 border border-zinc-700"
          required
        />
        <select
          value={formData.role}
          onChange={(e) => setFormData({ ...formData, role: e.target.value })}
          className="w-full p-3 rounded bg-zinc-800 border border-zinc-700"
        >
          <option value="user">Listener (User)</option>
          <option value="artist">Artist (Can upload music & albums)</option>
        </select>
        <button className="w-full py-3 bg-green-500 text-black font-bold rounded-full hover:bg-green-400">
          Create Account
        </button>
        <p className="text-center text-sm text-zinc-400">
          Already have an account?{' '}
          <Link to="/login" className="text-white underline">
            Log in
          </Link>
        </p>
      </form>
    </div>
  );
}