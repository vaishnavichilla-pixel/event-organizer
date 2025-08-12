import React from 'react';
import './EventCard.css'; // optional, if styling is here

const EventCard = ({ event, onDelete }) => {
  return (
    <div className="event-card">
      <h2>{event.title}</h2>
      <p><strong>Club:</strong> {event.club}</p>
      <p><strong>Date:</strong> {event.date}</p>
      <p><strong>Description:</strong> {event.description}</p>
      <button className="delete-btn" onClick={onDelete}>Delete</button>
    </div>
  );
};

export default EventCard;