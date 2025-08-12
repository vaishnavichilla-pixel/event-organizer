import React, { useEffect, useState } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../firebase';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    const fetchEvents = async () => {
      const querySnapshot = await getDocs(collection(db, 'events'));
      const eventList = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setEvents(eventList);
    };
    fetchEvents();
  }, []);

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">All Events</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {events.map(event => (
          <div key={event.id} className="border rounded p-4">
            <h2 className="text-xl font-semibold">{event.title}</h2>
            <p>{event.date} at {event.time}</p>
            <p>Organized by: {event.organizer}</p>
            <Link to={`/events/${event.id}`}>
              <button className="mt-2 px-3 py-1 bg-blue-600 text-white rounded">View Details</button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;

