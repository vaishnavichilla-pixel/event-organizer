import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import Login from './pages/Login';
import CreateEvent from './pages/CreateEvent';
import OrganiserDashboard from './pages/OrganiserDashboard';
import StudentDashboard from './pages/StudentDashboard';
import EditEvent from './pages/EditEvent';
import StudentRegistrations from './pages/StudentRegistrations';
import SignUp from './pages/SignUp'; // 👈 Make sure this matches the file name


function App() {
  return (
    <Router>
      <Routes>
        {/* 🏠 Home page now shows at root path */}
        <Route path="/" element={<HomePage />} />

        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/create-event" element={<CreateEvent />} />
        <Route path="/organiser-dashboard" element={<OrganiserDashboard />} />
        <Route path="/student-dashboard" element={<StudentDashboard />} />
        <Route path="/edit-event/:eventId" element={<EditEvent />} />
        <Route path="/student-registrations/:eventId" element={<StudentRegistrations />} />

        {/* 🛑 404 fallback */}
        <Route path="*" element={<div className="text-center p-10 text-xl">404 - Page not found 😢</div>} />
      </Routes>
    </Router>
  );
}

export default App;
