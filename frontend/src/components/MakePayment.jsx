import React, { useState, useEffect } from 'react';
import api from '../api';

const MakePayment = ({ student }) => {
  const [fees, setFees] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/fees/').then(res => setFees(res.data));
  }, []);

  const handlePay = async () => {
    if (!selected) return;
    setLoading(true);
    setError('');
    try {
      const res = await api.post('/payment/initiate/', {
        student_id: student.id,
        fee_category_id: selected.id,
      });

      if (!window.PaystackPop) {
        setError('Paystack not loaded. Try again.');
        setLoading(false);
        return;
      }

      const handler = window.PaystackPop.setup({
        key: import.meta.env.VITE_PAYSTACK_PUBLIC_KEY,
        email: res.data.email,
        amount: res.data.amount,
        reference: `GSU-${Date.now()}`,
        onClose: () => {
          setLoading(false);
        },
        onSuccess: async (response) => {
          try {
            await api.post('/payment/verify/', {
              reference: response.reference,
              student_id: student.id,
              fee_category_id: selected.id,
            });
            setLoading(false);
            setSelected(null);
            alert('Payment successful! Check your receipts.');
          } catch (err) {
            setLoading(false);
            setError('Payment received but failed to save. Contact admin with ref: ' + response.reference);
          }
        },
      });
      handler.openIframe();
    } catch (err) {
      setError('Error: ' + (err?.message || JSON.stringify(err)));
      setLoading(false);
    }
  };

  return (
    <div>
      <h2 className="text-lg font-semibold text-gray-800 mb-4">Make a Payment</h2>

      {!selected ? (
        <div className="space-y-3">
          <p className="text-xs text-gray-400 uppercase font-bold">Select Payment Type</p>
          {fees.map(fee => (
            <button
              key={fee.id}
              onClick={() => setSelected(fee)}
              className="w-full bg-white border border-gray-200 rounded-xl p-4 text-left hover:border-gsu-green transition min-h-[64px]"
            >
              <p className="font-semibold text-gray-800 text-sm">{fee.name}</p>
              <p className="text-xs text-gray-400 mt-1">{fee.description}</p>
            </button>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h3 className="font-semibold text-gray-800 mb-4">{selected.name}</h3>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-500">Name</span>
              <span className="font-medium text-right max-w-[60%]">{student.registration_no} : {student.full_name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Email</span>
              <span className="font-medium text-right max-w-[60%] text-xs">{student.email}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Payment Type</span>
              <span className="font-medium text-right max-w-[60%]">{selected.name}</span>
            </div>
            <hr />
            <div className="flex justify-between">
              <span className="text-gray-500">Fees</span>
              <span>₦{Number(selected.base_amount).toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Charges</span>
              <span>₦{Number(selected.charges).toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">VAT (7.5%)</span>
              <span>₦{Number(selected.vat).toLocaleString()}</span>
            </div>
            <hr />
            <div className="flex justify-between font-bold text-base">
              <span>Total</span>
              <span className="text-gsu-green">₦{Number(selected.total).toLocaleString()}</span>
            </div>
          </div>

          <p className="text-xs text-red-400 mt-3">*Please ensure your email address is correct</p>
          {error && <p className="text-red-500 text-sm mt-2">{error}</p>}

          <div className="flex gap-3 mt-6">
            <button
              onClick={handlePay}
              disabled={loading}
              className="flex-1 bg-gsu-green text-white py-3 rounded-lg font-semibold hover:bg-gsu-dark transition disabled:opacity-50 min-h-[48px]"
            >
              {loading ? 'Processing...' : 'Pay Now'}
            </button>
            <button
              onClick={() => setSelected(null)}
              className="flex-1 bg-gray-100 text-gray-600 py-3 rounded-lg font-semibold min-h-[48px]"
            >
              Back
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default MakePayment;
