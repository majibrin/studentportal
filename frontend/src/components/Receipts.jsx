import React, { useState, useEffect } from 'react';
import api from '../api';

const Receipts = ({ student }) => {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/payments/?student=${student.id}`)
      .then(res => {
        const mine = res.data.filter(p => p.student === student.id);
        setPayments(mine);
      })
      .finally(() => setLoading(false));
  }, [student.id]);

  if (loading) return <p className="text-gray-400 text-sm text-center mt-8">Loading receipts...</p>;
  if (!payments.length) return <p className="text-gray-400 text-sm text-center mt-8">No payments found.</p>;

  return (
    <div>
      <div className="mb-4">
        <p className="text-xs text-gray-400 uppercase font-bold">Registration Number</p>
        <p className="text-sm font-semibold text-gray-800">{student.registration_no}</p>
        <p className="text-xs text-gray-400 mt-1">{student.full_name}</p>
      </div>

      <div className="space-y-4">
        {payments.map((p, i) => (
          <div key={p.id} className="bg-white rounded-xl border border-gray-200 p-4">
            <div className="flex items-start justify-between mb-3">
              <span className="text-xs text-gray-400">#{i + 1}</span>
              <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
                p.status === 'Payment Received'
                  ? 'bg-green-100 text-green-700'
                  : 'bg-yellow-100 text-yellow-700'
              }`}>
                {p.status}
              </span>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Date</span>
                <span>{new Date(p.date_created).toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Reference</span>
                <span className="font-mono text-xs">{p.reference_id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Purpose</span>
                <span className="text-right max-w-[60%]">{p.fee_category_name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Email</span>
                <span className="text-right max-w-[60%] text-xs">{student.email}</span>
              </div>
              <hr />
              <div className="flex justify-between font-bold">
                <span>Amount</span>
                <span className="text-gsu-green">₦{Number(p.amount).toLocaleString()}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Receipts;
