import React, { useState } from 'react';
import api from '../api';

const Field = ({ label, name, formData, setFormData, readOnly = false, full = false }) => (
  <div className={`flex flex-col ${full ? 'md:col-span-2' : ''}`}>
    <label className="text-xs font-bold text-gray-400 uppercase mb-1">{label}</label>
    <input
      name={name}
      value={formData[name] || ''}
      readOnly={readOnly}
      onChange={(e) => !readOnly && setFormData({ ...formData, [name]: e.target.value })}
      className={`p-3 border rounded-lg text-sm min-h-[48px] ${
        readOnly
          ? 'bg-gray-50 text-gray-400 border-gray-200'
          : 'border-gray-300 focus:ring-2 focus:ring-gsu-green outline-none'
      }`}
    />
  </div>
);

const EditProfile = ({ student, setStudent, onCancel }) => {
  const [formData, setFormData] = useState(student);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.patch(`/students/${student.id}/`, formData);
      localStorage.setItem('student', JSON.stringify(res.data));
      setStudent(res.data);
    } catch {
      setError('Failed to save changes.');
    } finally {
      setLoading(false);
    }
  };

  const f = { formData, setFormData };

  return (
    <div className="min-h-screen bg-gray-50 pb-8">
      <div className="bg-gsu-green px-4 py-4">
        <p className="text-white font-bold text-sm">Edit Student Details</p>
        <p className="text-green-200 text-xs">Registration number and course are fixed</p>
      </div>
      <div className="max-w-2xl mx-auto px-4 pt-6">
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Field label="Reg No" name="registration_no" readOnly {...f} />
          <Field label="Full Name" name="full_name" readOnly {...f} />
          <Field label="Course" name="course" readOnly {...f} />
          <Field label="Level" name="level" {...f} />
          <Field label="Gender" name="gender" {...f} />
          <Field label="Marital Status" name="marital_status" {...f} />
          <Field label="State of Origin" name="state_of_origin" {...f} />
          <Field label="LGA" name="lga" {...f} />
          <Field label="Date of Birth" name="dob" {...f} />
          <Field label="Place of Birth" name="place_of_birth" {...f} />
          <Field label="E-Mail" name="email" {...f} />
          <Field label="GSM Number" name="gsm_number" {...f} />
          <Field label="Home Address" name="home_address" full {...f} />
          <Field label="Emergency Contact Name" name="emergency_contact_name" {...f} />
          <Field label="Emergency Contact GSM" name="emergency_contact_gsm" {...f} />

          {error && <p className="md:col-span-2 text-red-500 text-sm">{error}</p>}

          <div className="md:col-span-2 flex gap-3 mt-2">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-gsu-green text-white py-3 rounded-lg font-semibold hover:bg-gsu-dark transition disabled:opacity-50 min-h-[48px]"
            >
              {loading ? 'Saving...' : 'Update Details'}
            </button>
            <button
              type="button"
              onClick={onCancel}
              className="flex-1 bg-gray-100 text-gray-600 py-3 rounded-lg font-semibold hover:bg-gray-200 transition min-h-[48px]"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditProfile;
