// 📁 src/pages/CreateEvent.js

import React, { useState } from 'react';
import { db } from '../firebase';
import { collection, addDoc, Timestamp } from 'firebase/firestore';
import { useNavigate } from 'react-router-dom';

const CreateEvent = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');
  const [venue, setVenue] = useState('');
  const [error, setError] = useState('');

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Form validation
    if (!title || !description || !date || !venue) {
      setError('Please fill out all fields.');
      return;
    }

    try {
      await addDoc(collection(db, 'events'), {
        title,
        description,
        venue,
        date: Timestamp.fromDate(new Date(date)),
        createdAt: Timestamp.now()
      });

      alert('🎉 Event created successfully!');
      navigate('/organiser-dashboard');
    } catch (err) {
      console.error('Error creating event:', err);
      setError('Failed to create event. Try again!');
    }
  };

  return (
    <div className="p-6 max-w-lg mx-auto bg-white rounded-xl shadow-lg">
      <h2 className="text-2xl font-bold mb-4 text-center text-green-700">📅 Create New Event</h2>

      {error && <p className="text-red-600 text-sm text-center mb-2">{error}</p>}

      <form onSubmit={handleSubmit} className="space-y-4">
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
          className="w-full py-2 bg-green-600 text-white rounded hover:bg-green-700"
        >
          Create Event
        </button>
      </form>
    </div>
  );
};

export default CreateEvent;
