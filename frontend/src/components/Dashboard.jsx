import React, { useState } from 'react';
import EditProfile from './EditProfile';
import MakePayment from './MakePayment';
import Receipts from './Receipts';

const NAV = [
  { key: 'dashboard', label: 'Dashboard' },
  { key: 'payment', label: 'Make a Payment' },
  { key: 'receipts', label: 'Receipts' },
];

const Dashboard = ({ student, setStudent }) => {
  const [view, setView] = useState('dashboard');
  const [isEditing, setIsEditing] = useState(false);

  const handleLogout = () => setStudent(null);

  const fields = [
    { label: 'Registration No', val: student.registration_no },
    { label: 'Full Name', val: student.full_name },
    { label: 'Course', val: student.course },
    { label: 'Level', val: student.level },
    { label: 'Gender', val: student.gender },
    { label: 'Marital Status', val: student.marital_status },
    { label: 'State of Origin', val: student.state_of_origin },
    { label: 'LGA', val: student.lga },
    { label: 'Date of Birth', val: student.dob },
    { label: 'Place of Birth', val: student.place_of_birth },
    { label: 'E-Mail', val: student.email },
    { label: 'GSM Number', val: student.gsm_number },
    { label: 'Home Address', val: student.home_address, full: true },
    { label: 'Emergency Contact', val: student.emergency_contact_name },
    { label: 'Emergency GSM', val: student.emergency_contact_gsm },
  ];

  if (isEditing) return (
    <EditProfile
      student={student}
      setStudent={(s) => { setStudent(s); setIsEditing(false); }}
      onCancel={() => setIsEditing(false)}
    />
  );

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-gsu-green px-4 py-4 flex items-center justify-between">
        <div>
          <p className="text-white font-bold text-sm">Bursary Unit, GSU</p>
          <p className="text-green-200 text-xs">Finance Management Portal</p>
        </div>
        <span className="text-green-100 text-xs">{student.full_name}</span>
      </div>

      <div className="max-w-2xl mx-auto px-4 pt-6">
        {view === 'dashboard' && (
          <>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-800">Student Profile</h2>
              <button
                onClick={() => setIsEditing(true)}
                className="px-4 py-2 bg-gsu-green text-white text-sm rounded-lg hover:bg-gsu-dark transition min-h-[48px]"
              >
                Edit Details
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {fields.map(f => (
                <div key={f.label} className={`bg-white rounded-xl p-4 border border-gray-100 ${f.full ? 'md:col-span-2' : ''}`}>
                  <span className="block text-xs font-bold text-gray-400 uppercase tracking-wider">{f.label}</span>
                  <p className="text-gray-800 mt-1 text-sm">{f.val || '—'}</p>
                </div>
              ))}
            </div>
          </>
        )}

        {view === 'payment' && <MakePayment student={student} />}
        {view === 'receipts' && <Receipts student={student} />}
      </div>

      {/* Bottom Nav */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 flex">
        {NAV.map(n => (
          <button
            key={n.key}
            onClick={() => setView(n.key)}
            className={`flex-1 py-3 text-xs font-semibold transition min-h-[48px] ${
              view === n.key ? 'text-gsu-green border-t-2 border-gsu-green' : 'text-gray-400'
            }`}
          >
            {n.label}
          </button>
        ))}
        <button
          onClick={handleLogout}
          className="flex-1 py-3 text-xs font-semibold text-red-400 min-h-[48px]"
        >
          Log Out
        </button>
      </div>
    </div>
  );
};

export default Dashboard;
