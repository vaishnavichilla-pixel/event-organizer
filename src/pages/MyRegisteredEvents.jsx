// src/pages/MyRegisteredEvents.jsx

import React, { useEffect, useState } from 'react';
import { db, auth } from '../firebase';
import { collection, query, where, getDocs, doc, getDoc } from 'firebase/firestore';

const MyRegisteredEvents = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchRegisteredEvents = async () => {
    try {
      const user = auth.currentUser;
      if (!user) return;

      const registrationsRef = collection(db, 'registrations');
      const q = query(registrationsRef, where('studentId', '==', user.uid));
      const querySnapshot = await getDocs(q);

      const eventPromises = querySnapshot.docs.map(async (regDoc) => {
        const eventRef = doc(db, 'events', regDoc.data().eventId);
        const eventSnap = await getDoc(eventRef);
        return eventSnap.exists() ? { id: eventSnap.id, ...eventSnap.data() } : null;
      });

      const registeredEvents = (await Promise.all(eventPromises)).filter(Boolean);
      setEvents(registeredEvents);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching registered events:", err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRegisteredEvents();
  }, []);

  if (loading) return <p className="text-center mt-10">Loading your registered events... 🌀</p>;

  if (events.length === 0) return <p className="text-center mt-10">You haven't registered for any events yet. 🥺</p>;

  return (
    <div className="max-w-3xl mx-auto p-4">
      <h2 className="text-2xl font-bold mb-6">🎟️ My Registered Events</h2>
      <ul className="space-y-4">
        {events.map(event => (
          <li key={event.id} className="border p-4 rounded-xl shadow-md bg-white">
            <h3 className="text-xl font-semibold">{event.title}</h3>
            <p className="text-sm text-gray-600">📅 {event.date} at {event.time}</p>
            <p className="text-sm text-gray-600">🏢 Organized by {event.organizer}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default MyRegisteredEvents;
