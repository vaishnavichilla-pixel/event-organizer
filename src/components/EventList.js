import React, { useEffect, useState } from 'react';
import { collection, getDocs, doc, updateDoc, arrayUnion } from 'firebase/firestore';
import { db } from '../firebase';
import { getAuth } from 'firebase/auth';

function EventList() {
  const [events, setEvents] = useState([]);
  const auth = getAuth();

  useEffect(() => {
    const fetchEvents = async () => {
      const eventsCollection = collection(db, 'events');
      const eventSnapshot = await getDocs(eventsCollection);
      const eventList = eventSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setEvents(eventList);
    };

    fetchEvents();
  }, []);

  const handleRegister = async (eventId) => {
    const user = auth.currentUser;

    if (!user) {
      alert('Please login first.');
      return;
    }

    const eventRef = doc(db, 'events', eventId);

    try {
      await updateDoc(eventRef, {
        registeredUsers: arrayUnion(user.email),
      });
      alert('✅ Registered successfully!');
    } catch (error) {
      console.error('Registration error:', error);
      alert('❌ Registration failed. Try again.');
    }
  };

  return (
    <div style={styles.list}>
      {events.map(event => (
        <div key={event.id} style={styles.card}>
          <h3>{event.title}</h3>
          <p>{event.description}</p>
          <p><strong>Date:</strong> {event.date} ⏰ {event.time}</p>
          <button style={styles.registerButton} onClick={() => handleRegister(event.id)}>
            Register
          </button>
        </div>
      ))}
    </div>
  );
}

const styles = {
  list: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginTop: '30px',
  },
  card: {
    backgroundColor: '#f0f0f0',
    borderRadius: '8px',
    padding: '20px',
    margin: '15px',
    width: '300px',
    boxShadow: '0 0 10px rgba(0,0,0,0.1)',
  },
  registerButton: {
    marginTop: '10px',
    padding: '8px 12px',
    backgroundColor: '#4caf50',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
  },
};

export default EventList;