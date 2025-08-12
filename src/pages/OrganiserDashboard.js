// 📁 src/pages/OrganiserDashboard.js

import React, { useEffect, useState } from 'react';
import { auth, db } from '../firebase';
import { useNavigate } from 'react-router-dom';
import { onAuthStateChanged } from 'firebase/auth';
import { collection, query, where, getDocs } from 'firebase/firestore';

function OrganiserDashboard() {
  const navigate = useNavigate();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true); // optional: loading state
  const [error, setError] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        try {
          const q = query(
            collection(db, 'events'),
            where('organiserId', '==', user.uid) // ✅ British spelling
          );
          const snapshot = await getDocs(q);
          const eventData = snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data(),
          }));
          setEvents(eventData);
        } catch (err) {
          console.error('Error fetching events:', err);
          setError('Failed to fetch your events.');
        } finally {
          setLoading(false);
        }
      } else {
        navigate('/login');
      }
    });

    return () => unsubscribe();
  }, [navigate]);

  const handleLogout = async () => {
    await auth.signOut();
    navigate('/login');
  };

  return (
    <div className="p-6 bg-gradient-to-bl from-pink-100 to-purple-200 min-h-screen text-center">
      <h2 className="text-3xl font-extrabold text-purple-800 mb-4">👩‍💼 Organiser Dashboard</h2>
      <p className="text-gray-700 text-lg mb-8">
        Welcome, event organiser! You can create, edit, and manage events here.
      </p>

      <button
        onClick={() => navigate('/create-event')}
        className="mb-6 px-6 py-3 bg-green-500 text-white rounded-lg hover:bg-green-600"
      >
        ➕ Create New Event
      </button>

      <h3 className="text-2xl font-semibold text-purple-700 mt-6 mb-4">Your Events</h3>

      {loading ? (
        <p className="text-gray-600">Loading events...</p>
      ) : error ? (
        <p className="text-red-600">{error}</p>
      ) : events.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {events.map(event => (
            <div key={event.id} className="p-5 bg-white rounded-xl shadow-md text-left">
              <h4 className="text-xl font-bold text-blue-700 mb-1">{event.title}</h4>
              <p className="text-sm text-gray-600 mb-2">{event.date}</p>
              <p className="text-gray-700 mb-4">{event.description}</p>
              <div className="flex gap-3">
                <button
                  onClick={() => navigate(`/edit-event/${event.id}`)}
                  className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
                >
                  ✏️ Edit Event
                </button>
                <button
                  onClick={() => navigate(`/student-registrations/${event.id}`)}
                  className="px-4 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600"
                >
                  📋 View Registrations
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-gray-600">No events created yet.</p>
      )}

      <button
        onClick={handleLogout}
        className="mt-10 px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
      >
        Logout
      </button>
    </div>
  );
}

export default OrganiserDashboard;
