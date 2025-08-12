import React, { useEffect, useState } from 'react';
import { collection, getDocs, updateDoc, doc, arrayUnion } from 'firebase/firestore';
import { db, auth } from '../firebase';
import { onAuthStateChanged } from 'firebase/auth';

function UpcomingEvents() {
  const [events, setEvents] = useState([]);
  const [user, setUser] = useState(null);
  const [registeredEventIds, setRegisteredEventIds] = useState([]);

  useEffect(() => {
    // Listen to auth changes
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const fetchEvents = async () => {
      const snapshot = await getDocs(collection(db, 'events'));
      const eventData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
      }));
      setEvents(eventData);

      if (user) {
        const registeredIds = eventData
          .filter(event =>
            event.registrations?.some(reg => reg.uid === user.uid)
          )
          .map(event => event.id);
        setRegisteredEventIds(registeredIds);
      }
    };

    fetchEvents();
  }, [user]);

  const handleRegister = async (eventId) => {
    if (!user) return alert("Please log in first!");

    const eventRef = doc(db, 'events', eventId);
    await updateDoc(eventRef, {
      registrations: arrayUnion({
        uid: user.uid,
        email: user.email,
      }),
    });

    alert('🎉 Registered successfully!');
    setRegisteredEventIds(prev => [...prev, eventId]);
  };

  return (
    <div className="p-6 bg-gradient-to-br from-blue-50 to-purple-100 min-h-screen">
      <h2 className="text-3xl font-bold text-center mb-6 text-purple-700">🌟 Upcoming Campus Events 🌟</h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {events.map(event => (
          <div key={event.id} className="bg-white rounded-2xl shadow-lg p-6 transition transform hover:scale-105">
            <h3 className="text-xl font-semibold text-blue-800">{event.name}</h3>
            <p className="text-gray-600 mt-2">{event.description}</p>
            <p className="mt-2">📅 <strong>Date:</strong> {event.date}</p>
            <p className="mt-1">⏰ <strong>Time:</strong> {event.time || 'TBD'}</p>
            <p className="mt-1">📍 <strong>Location:</strong> {event.location}</p>

            {user && registeredEventIds.includes(event.id) ? (
              <button
                disabled
                className="mt-4 px-4 py-2 bg-green-500 text-white rounded shadow cursor-not-allowed"
              >
                ✅ Registered
              </button>
            ) : (
              <button
                onClick={() => handleRegister(event.id)}
                className="mt-4 px-4 py-2 bg-purple-600 text-white rounded shadow hover:bg-purple-700"
              >
                Register
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default UpcomingEvents;
