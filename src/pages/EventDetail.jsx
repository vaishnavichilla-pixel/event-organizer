// src/pages/EventDetail.jsx

import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { db, auth } from "../firebase";
import {
  doc,
  getDoc,
  addDoc,
  collection,
  Timestamp
} from "firebase/firestore";
import { toast } from "react-hot-toast";
import emailjs from "@emailjs/browser";

function EventDetail() {
  const { id } = useParams();
  const [event, setEvent] = useState(null);

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const eventRef = doc(db, "events", id);
        const eventSnap = await getDoc(eventRef);
        if (eventSnap.exists()) {
          setEvent({ id: eventSnap.id, ...eventSnap.data() });
        } else {
          toast.error("Event not found.");
        }
      } catch (error) {
        console.error("Error fetching event:", error);
        toast.error("Failed to load event.");
      }
    };

    fetchEvent();
  }, [id]);

  const handleRegister = async () => {
    try {
      const user = auth.currentUser;
      if (!user || !event) {
        toast.error("You must be logged in to register.");
        return;
      }

      await addDoc(collection(db, "registrations"), {
        studentId: user.uid,
        studentName: user.displayName || "Anonymous Student",
        eventId: event.id,
        eventName: event.title || "Untitled Event",
        clubId: event.clubId || "unknown",
        timestamp: Timestamp.now(),
      });

      await emailjs.send(
        "service_6pzeh3v",    // your service ID
        "template_g66ncof",   // your template ID
        {
          to_name: user.displayName || "Student",
          to_email: user.email,
          event_title: event.title || "Untitled Event",
          event_location: event.location || "TBA",
          event_date: event.date || "TBA",
          event_time: event.time || "TBA",
        },
        "bJzTQD6FhWtTYlUck"   // your public key
      );

      toast.success("Registered and email sent!");
    } catch (err) {
      console.error("Registration or email error:", err);
      toast.error("Something went wrong.");
    }
  };

  if (!event) {
    return <p className="text-center mt-10">Loading event details... 🌀</p>;
  }

  return (
    <div className="max-w-xl mx-auto mt-10 p-6 bg-white shadow-lg rounded-lg">
      <h2 className="text-2xl font-bold mb-2">{event.title}</h2>
      <p className="text-gray-700 mb-2">{event.description}</p>
      <p><strong>Location:</strong> {event.location}</p>
      <p><strong>Date:</strong> {event.date}</p>
      <p><strong>Time:</strong> {event.time}</p>

      <button
        className="mt-4 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded"
        onClick={handleRegister}
      >
        Register for Event
      </button>
    </div>
  );
}

export default EventDetail;
