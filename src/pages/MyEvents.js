import React, { useEffect, useState } from 'react';
import { db, auth } from '../firebase';
import { collection, query, where, getDocs } from 'firebase/firestore';
import '../styles/MyEvents.css';

const MyEvents = () => {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    const fetchRegisteredEvents = async () => {
      try {
        const user = auth.currentUser;
        if (!user) return;

        // Query registration collection for current user's email
        const q = query(
          collection(db, 'registrations'),
          where('studentEmail', '==', user.email)
        );
        const querySnapshot = await getDocs(q);

        const eventList = [];
        for (let doc of querySnapshot.docs) {
          const eventRef = doc.data().eventRef;
          if (eventRef) {
            const eventDoc = await eventRef.get();
            if (eventDoc.exists()) {
              eventList.push(eventDoc.data());
            }
          }
        }

        setEvents(eventList);
      } catch (err) {
        console.error("Error fetching registered events:", err);
      }
    };

    fetchRegisteredEvents();
  }, []);

  return (
    <div className="my-events-container">
      <h2>📅 My Registered Events</h2>
      {events.length === 0 ? (
        <p>No events registered yet.</p>
      ) : (
        <ul className="event-list">
          {events.map((event, index) => (
            <li key={index} className="event-card">
              <h3>{event.name}</h3>
              <p><strong>Date:</strong> {event.date}</p>
              <p><strong>Location:</strong> {event.location}</p>
              <p><strong>Description:</strong> {event.description}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default MyEvents;