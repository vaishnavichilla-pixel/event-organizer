// pages/PostEvent.js
import React, { useEffect, useState } from 'react';
import { db, auth } from '../firebase';
import {
  addDoc,
  collection,
  doc,
  getDoc,
  updateDoc,
  serverTimestamp,
} from 'firebase/firestore';
import { useNavigate, useLocation } from 'react-router-dom';

const PostEvent = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [venue, setVenue] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [eventId, setEventId] = useState(null);

  const navigate = useNavigate();
  const location = useLocation();

  // Extract ?edit=eventId from URL
  useEffect(() => {
    const queryParams = new URLSearchParams(location.search);
    const id = queryParams.get('edit');
    if (id) {
      setIsEditing(true);
      setEventId(id);
      fetchEventDetails(id);
    }
  }, [location.search]);

  const fetchEventDetails = async (id) => {
    try {
      const docRef = doc(db, 'events', id);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        const data = docSnap.data();
        setTitle(data.title);
        setDescription(data.description);
        setDate(data.date);
        setTime(data.time);
        setVenue(data.venue);
      }
    } catch (error) {
      console.error('Failed to fetch event:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const user = auth.currentUser;
    if (!user) return alert('Login required.');

    const eventData = {
      title,
      description,
      date,
      time,
      venue,
      organiserId: user.uid,
      timestamp: serverTimestamp(),
    };

    try {
      if (isEditing && eventId) {
        await updateDoc(doc(db, 'events', eventId), eventData);
        alert('✅ Event updated!');
      } else {
        await addDoc(collection(db, 'events'), eventData);
        alert('🎉 Event created!');
      }
      navigate('/organiser-dashboard');
    } catch (error) {
      console.error('Error saving event:', error);
    }
  };

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">
        {isEditing ? '✏️ Edit Event' : '➕ Post New Event'}
      </h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          className="w-full border p-2 rounded"
          type="text"
          placeholder="Event Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <textarea
          className="w-full border p-2 rounded"
          placeholder="Event Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        ></textarea>
        <input
          className="w-full border p-2 rounded"
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />
        <input
          className="w-full border p-2 rounded"
          type="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
          required
        />
        <input
          className="w-full border p-2 rounded"
          type="text"
          placeholder="Venue"
          value={venue}
          onChange={(e) => setVenue(e.target.value)}
          required
        />
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          {isEditing ? 'Update Event' : 'Post Event'}
        </button>
      </form>
    </div>
  );
};

export default PostEvent;
