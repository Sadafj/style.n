import React, { useEffect, useState } from 'react';
import api from '@/lib/api';
import { Button } from '@/components/ui/button';

export default function Profile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;
    const fetchProfile = async () => {
      setError(null);
      setLoading(true);
      try {
        const res = await api.get('/api/users/profile');
        if (mounted) setUser(res.data);
      } catch (err) {
        setError(err?.response?.data?.message || err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
    return () => { mounted = false; };
  }, []);

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-3xl mx-auto bg-white p-6 rounded-xl shadow">
        <h1 className="text-2xl font-bold mb-4">Profile</h1>
        {loading ? (
          <p>Loading...</p>
        ) : error ? (
          <p className="text-red-500">{error}</p>
        ) : (
          <div>
            <p><strong>Name:</strong> {user?.name}</p>
            <p><strong>Email:</strong> {user?.email}</p>
            <div className="mt-6">
              <Button variant="outline" onClick={() => { try { localStorage.removeItem('token') } catch(e){}; window.location.href='/'; }}>Logout</Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
