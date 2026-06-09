import React, { useState } from 'react';
import api from '../api';

const Login = ({ setStudent }) => {
  const [regNo, setRegNo] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await api.post('/login/', { registration_no: regNo, password });
      localStorage.setItem('token', res.data.token);
      setStudent(res.data.student);
    } catch (err) {
      setError(err.response?.data?.error || 'Connection failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gsu-green flex flex-col items-center justify-center p-4">
      <div className="mb-8 text-center">
        <h1 className="text-white text-2xl font-bold">Bursary Unit</h1>
        <p className="text-green-200 text-sm">Gombe State University</p>
        <p className="text-green-100 text-xs mt-1 uppercase tracking-widest">Finance Management Portal</p>
      </div>

      <div className="w-full max-w-sm bg-white rounded-2xl shadow-xl p-8">
        <h2 className="text-lg font-semibold text-gray-800 mb-6 text-center">Student Login</h2>
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="text-xs font-bold text-gray-400 uppercase">Registration Number</label>
            <input
              type="text"
              value={regNo}
              onChange={(e) => setRegNo(e.target.value)}
              className="mt-1 w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gsu-green"
              placeholder="e.g. UG22/SCCS/1007"
            />
          </div>
          <div>
            <label className="text-xs font-bold text-gray-400 uppercase">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gsu-green"
              placeholder="Password"
            />
          </div>
          {error && <p className="text-red-500 text-sm text-center">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gsu-green text-white p-3 rounded-lg font-semibold hover:bg-gsu-dark transition disabled:opacity-50 min-h-[48px]"
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
