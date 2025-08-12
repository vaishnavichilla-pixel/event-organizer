// RegistrationSuccess.js
import React from 'react';
import { useNavigate } from 'react-router-dom';

function RegistrationSuccess() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-green-50 text-center p-4">
      <h1 className="text-4xl font-bold text-green-700 mb-4">🎉 Registered Successfully!</h1>
      <p className="text-lg text-gray-700 mb-6">
        You have successfully registered for the event. We hope you have a great time!
      </p>
      <div className="flex gap-4">
        <button
          onClick={() => navigate('/student-dashboard')}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
        >
          Go to Dashboard
        </button>
        <button
          onClick={() => navigate('/my-registered-events')}
          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded"
        >
          My Registered Events
        </button>
      </div>
    </div>
  );
}

export default RegistrationSuccess;
