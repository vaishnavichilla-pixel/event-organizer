import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { auth } from '../firebase';

const Navbar = ({ role }) => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await auth.signOut();
    navigate('/login');
  };

  return (
    <nav className="bg-indigo-600 text-white px-6 py-3 flex justify-between items-center">
      <Link to="/" className="font-bold text-xl">🎓 Campus Events</Link>
      
      <div className="flex gap-4 items-center">
        {role === 'student' && (
          <Link to="/student" className="hover:underline">Dashboard</Link>
        )}
        {role === 'organiser' && (
          <>
            <Link to="/organiser" className="hover:underline">Dashboard</Link>
            <Link to="/create-event" className="hover:underline">Create Event</Link>
          </>
        )}
        {role && (
          <button
            onClick={handleLogout}
            className="bg-white text-indigo-600 px-3 py-1 rounded hover:bg-gray-100"
          >
            Logout
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
