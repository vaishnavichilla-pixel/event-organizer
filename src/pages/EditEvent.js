// 📁 src/pages/EditEvent.js

import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { db } from '../firebase';
import { doc, getDoc, updateDoc, Timestamp } from 'firebase/firestore';

const EditEvent = () => {
  const { eventId } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');
  const [venue, setVenue] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const docRef = doc(db, 'events', eventId);
        const eventSnap = await getDoc(docRef);

        if (eventSnap.exists()) {
          const data = eventSnap.data();
          setTitle(data.title || '');
          setDescription(data.description || '');
          setVenue(data.venue || '');

          if (data.date) {
            const parsedDate = data.date.toDate
              ? data.date.toDate()
              : new Date(data.date);
            setDate(parsedDate.toISOString().slice(0, 10));
          } else {
            setDate('');
          }
        } else {
          setError('Event not found');
        }
      } catch (err) {
        console.error('Error loading event:', err);
        setError('Error loading event data');
      } finally {
        setLoading(false);
      }
    };

    fetchEvent();
  }, [eventId]);

  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      const eventRef = doc(db, 'events', eventId);
      await updateDoc(eventRef, {
        title,
        description,
        venue,
        date: Timestamp.fromDate(new Date(date))
      });

      alert('Event updated successfully!');
      navigate('/organiser-dashboard');
    } catch (err) {
      console.error('Error updating event:', err);
      setError('Failed to update event');
    }
  };

  if (loading) return <p className="p-4">Loading...</p>;
  if (error) return <p className="p-4 text-red-600">{error}</p>;

  return (
    <div className="p-6 max-w-lg mx-auto bg-white rounded-xl shadow-lg">
      <h2 className="text-2xl font-bold mb-4 text-center text-purple-700">✏️ Edit Event</h2>
      <form onSubmit={handleUpdate} className="space-y-4">
        <input
          type="text"
          placeholder="Event Title"
          className="w-full p-2 border rounded"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <textarea
          placeholder="Description"
          className="w-full p-2 border rounded"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
        <input
          type="date"
          className="w-full p-2 border rounded"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Venue"
          className="w-full p-2 border rounded"
          value={venue}
          onChange={(e) => setVenue(e.target.value)}
          required
        />
        <button
          type="submit"
          className="w-full py-2 bg-purple-600 text-white rounded hover:bg-purple-700"
        >
          Update Event
        </button>
      </form>
    </div>
  );
};

export default EditEvent;
