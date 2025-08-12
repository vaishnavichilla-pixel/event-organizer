// src/pages/StudentDashboard.js
import React, { useEffect, useState } from 'react';
import { db, auth } from '../firebase';
import {
  collection,
  getDocs,
  addDoc,
  query,
  where,
  deleteDoc,
  doc,
} from 'firebase/firestore';

const StudentDashboard = () => {
  const [events, setEvents] = useState([]);
  const [registeredEvents, setRegisteredEvents] = useState([]);

  const user = auth.currentUser;

  useEffect(() => {
    fetchEvents();
    if (user) {
      fetchRegistrations();
    }
  }, [user]);

  const fetchEvents = async () => {
    const eventsSnapshot = await getDocs(collection(db, 'events'));
    const eventsData = eventsSnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    setEvents(eventsData);
  };

  const fetchRegistrations = async () => {
    const q = query(
      collection(db, 'registrations'),
      where('studentId', '==', user.uid)
    );
    const regSnapshot = await getDocs(q);
    const regData = regSnapshot.docs.map((doc) => doc.data().eventId);
    setRegisteredEvents(regData);
  };

  const handleRegister = async (event) => {
    if (!user) return;

    const alreadyRegistered = registeredEvents.includes(event.id);
    if (alreadyRegistered) {
      // Unregister
      const q = query(
        collection(db, 'registrations'),
        where('studentId', '==', user.uid),
        where('eventId', '==', event.id)
      );
      const snapshot = await getDocs(q);
      snapshot.forEach(async (docu) => {
        await deleteDoc(doc(db, 'registrations', docu.id));
      });
      alert('You have unregistered from this event.');
    } else {
      // Register
      await addDoc(collection(db, 'registrations'), {
        studentId: user.uid,
        studentName: user.displayName || 'Student',
        eventId: event.id,
        eventName: event.title,
        clubId: event.clubId || '',
        timestamp: new Date(),
      });
      alert('🎉 You have successfully registered!');
    }

    fetchRegistrations(); // refresh state
  };

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h2 className="text-3xl font-bold mb-6">🎓 Student Dashboard</h2>
      <div className="grid md:grid-cols-2 gap-6">
        {events.map((event) => (
          <div
            key={event.id}
            className={`p-5 rounded-xl shadow-lg border ${
              registeredEvents.includes(event.id)
                ? 'bg-green-100 border-green-400'
                : 'bg-white'
            }`}
          >
            <h3 className="text-xl font-semibold mb-2">{event.title}</h3>
            <p className="mb-1">
              <strong>Date:</strong>{' '}
              {new Date(event.date).toLocaleDateString()}
            </p>
            <p className="mb-1">
              <strong>Time:</strong> {event.time || '--:--'}
            </p>
            <p className="mb-3 text-gray-700">
              <strong>Description:</strong> {event.description}
            </p>
            <button
              onClick={() => handleRegister(event)}
              className={`px-4 py-2 rounded-md text-white ${
                registeredEvents.includes(event.id)
                  ? 'bg-red-600 hover:bg-red-700'
                  : 'bg-blue-600 hover:bg-blue-700'
              }`}
            >
              {registeredEvents.includes(event.id)
                ? 'Unregister'
                : 'Register'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StudentDashboard;
