import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import api from '@/lib/api';
import { toast } from 'sonner';
import { useDispatch } from 'react-redux';
import { setCredentials } from '@/store/authSlice';

export default function Signup() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await api.post('/api/auth/register', { name, email, password });
      const token = res?.data?.data?.token;
      const user = { id: res?.data?.data?.id, name: res?.data?.data?.name, email: res?.data?.data?.email };
      if (token) {
        try { localStorage.setItem('token', token); } catch (e) {}
        dispatch(setCredentials({ user, token }));
        toast.success('Registration successful. You are now logged in.');
        setTimeout(() => navigate('/'), 900);
      } else {
        toast.success('Registration successful. Please log in.');
        setTimeout(() => navigate('/login'), 1200);
      }
    } catch (err) {
      setError(err?.response?.data?.message || err.message || 'Signup failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <form onSubmit={submit} className="w-full max-w-md bg-white rounded-xl shadow p-6">
        <h1 className="text-2xl font-bold mb-4">Sign Up</h1>
        {error && <p className="mb-3 text-red-500">{error}</p>}

        <label className="block mb-2">Full name</label>
        <Input value={name} onChange={(e) => setName(e.target.value)} type="text" placeholder="Jane Doe" required />
        <label className="block mb-2 mt-4">Email</label>
        <Input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="you@example.com" required />
        <label className="block mb-2 mt-4">Password</label>
        <Input value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="••••••" required />

        <div className="mt-6 flex items-center justify-between">
          <Button type="submit" className="px-6" disabled={loading}>{loading ? 'Signing up...' : 'Sign Up'}</Button>
          <Button variant="link" asChild>
            <a href="/login">Login</a>
          </Button>
        </div>
      </form>
    </div>
  );
}
