import React, { useState } from 'react';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import PasswordChange from './components/PasswordChange';

function App() {
  const [student, setStudent] = useState(() => {
    const s = localStorage.getItem('student');
    return s ? JSON.parse(s) : null;
  });

  const handleSetStudent = (data) => {
    if (data) {
      localStorage.setItem('student', JSON.stringify(data));
    } else {
      localStorage.removeItem('student');
      localStorage.removeItem('token');
    }
    setStudent(data);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {!student ? (
        <Login setStudent={handleSetStudent} />
      ) : !student.has_changed_password ? (
        <div className="flex items-center justify-center min-h-screen bg-black/20">
          <PasswordChange student={student} onComplete={handleSetStudent} />
        </div>
      ) : (
        <Dashboard student={student} setStudent={handleSetStudent} />
      )}
    </div>
  );
}

export default App;
