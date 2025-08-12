// 📁 src/pages/ManageEvents.js
import React, { useEffect, useState } from 'react';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { onAuthStateChanged } from 'firebase/auth';
import { db, auth } from '../firebase'; // adjust path if needed

const ManageEvents = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        console.log("✅ Logged in UID:", user.uid); // Debugging

        try {
          const q = query(
            collection(db, 'events'),
            where('organiserId', '==', user.uid)
          );
          const snapshot = await getDocs(q);
          const eventsData = snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
          }));

          console.log("📦 Events fetched for organiser:", eventsData); // Debugging
          setEvents(eventsData);
        } catch (error) {
          console.error("❌ Error fetching events:", error);
        } finally {
          setLoading(false);
        }
      } else {
        console.log("⚠️ User not logged in.");
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">✏️ Manage Your Events</h2>

      {loading ? (
        <p>Loading events...</p>
      ) : events.length > 0 ? (
        <div className="space-y-4">
          {events.map((event) => (
            <div key={event.id} className="bg-white rounded-lg shadow-md p-4">
              <h3 className="text-xl font-semibold">{event.title}</h3>
              <p className="text-sm text-gray-600">{event.date}</p>
              <p className="mt-2">{event.description}</p>
            </div>
          ))}
        </div>
      ) : (
        <p>No events posted yet.</p>
      )}
    </div>
  );
};

export default ManageEvents;
