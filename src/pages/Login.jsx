import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import api from '@/lib/api';
import { toast } from 'sonner';
import { useDispatch } from 'react-redux';
import { setCredentials } from '@/store/authSlice';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const submit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await api.post('/api/auth/login', { email, password });
      const token = res?.data?.data?.token;
      if (token) {
        try { localStorage.setItem('token', token); } catch (e) {}
        // set user in redux (we have data)
        const user = { id: res?.data?.data?.id, name: res?.data?.data?.name, email: res?.data?.data?.email };
        dispatch(setCredentials({ user, token }));
      }
      toast.success('Login successful');
      navigate('/');
    } catch (err) {
      setError(err?.response?.data?.message || err.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <form onSubmit={submit} className="w-full max-w-md bg-white rounded-xl shadow p-6">
        <h1 className="text-2xl font-bold mb-4">Login</h1>
        {error && <p className="mb-3 text-red-500">{error}</p>}

        <label className="block mb-2">Email</label>
        <Input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="you@example.com" required />
        <label className="block mb-2 mt-4">Password</label>
        <Input value={password} onChange={(e) => setPassword(e.target.value)} type="password" placeholder="••••••" required />

        <div className="mt-6 flex items-center justify-between">
          <Button type="submit" className="px-6" disabled={loading}>{loading ? 'Logging in...' : 'Login'}</Button>
          <Button variant="link" asChild>
            <a href="/signup">Sign Up</a>
          </Button>
        </div>
      </form>
    </div>
  );
}
