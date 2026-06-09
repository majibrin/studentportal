import React, { useState } from 'react';
import api from '../api';

const PasswordChange = ({ student, onComplete }) => {
  const [newPassword, setNewPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setError('');
    if (newPassword.length < 6) return setError('Password must be at least 6 characters.');
    if (newPassword !== confirm) return setError('Passwords do not match.');
    setLoading(true);
    try {
      const res = await api.patch(`/students/${student.id}/`, {
        password: newPassword,
        has_changed_password: true,
      });
      localStorage.setItem('student', JSON.stringify(res.data));
      onComplete(res.data);
    } catch {
      setError('Failed to update password.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-8 rounded-2xl w-full max-w-sm shadow-xl">
      <h2 className="text-lg font-bold text-gray-800 mb-1">Set New Password</h2>
      <p className="text-xs text-gray-400 mb-6">You must change your default password before continuing.</p>
      <div className="space-y-4">
        <div>
          <label className="text-xs font-bold text-gray-400 uppercase">New Password</label>
          <input
            type="password"
            className="mt-1 w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gsu-green outline-none min-h-[48px]"
            onChange={(e) => setNewPassword(e.target.value)}
          />
        </div>
        <div>
          <label className="text-xs font-bold text-gray-400 uppercase">Confirm Password</label>
          <input
            type="password"
            className="mt-1 w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gsu-green outline-none min-h-[48px]"
            onChange={(e) => setConfirm(e.target.value)}
          />
        </div>
        {error && <p className="text-red-500 text-sm">{error}</p>}
        <button
          onClick={handleSubmit}
          disabled={loading}
          className="w-full bg-gsu-green text-white py-3 rounded-lg font-semibold hover:bg-gsu-dark transition disabled:opacity-50 min-h-[48px]"
        >
          {loading ? 'Saving...' : 'Save Password'}
        </button>
      </div>
    </div>
  );
};

export default PasswordChange;
