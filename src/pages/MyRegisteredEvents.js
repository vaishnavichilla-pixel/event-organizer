import React, { useEffect, useState } from "react";
import { auth, db } from "../firebase";
import {
  collection,
  query,
  where,
  getDocs,
  deleteDoc,
  doc,
} from "firebase/firestore";

const MyRegisteredEvents = () => {
  const [events, setEvents] = useState([]);
  const [message, setMessage] = useState("");

  const fetchRegisteredEvents = async () => {
    const user = auth.currentUser;
    if (!user) return;

    const regRef = collection(db, "registrations");
    const q = query(regRef, where("studentId", "==", user.uid));
    const snapshot = await getDocs(q);

    const registeredEvents = snapshot.docs.map((docSnap) => ({
      regId: docSnap.id,
      ...docSnap.data(),
    }));

    setEvents(registeredEvents);
  };

  const handleUnregister = async (regId) => {
    await deleteDoc(doc(db, "registrations", regId));
    setMessage("❌ You’ve successfully unregistered from the event.");
    fetchRegisteredEvents();
  };

  useEffect(() => {
    fetchRegisteredEvents();
  }, []);

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">📅 My Registered Events</h2>
      {message && <div className="mb-4 text-green-600 font-semibold">{message}</div>}

      {events.length === 0 ? (
        <p className="text-gray-500">You haven’t registered for any events yet.</p>
      ) : (
        <div className="grid gap-4">
          {events.map((event) => (
            <div key={event.regId} className="border p-4 rounded shadow bg-white">
              <h3 className="font-semibold text-lg">{event.eventName}</h3>
              <p className="text-sm text-gray-600">{event.timestamp?.toDate().toDateString()}</p>
              <button
                onClick={() => handleUnregister(event.regId)}
                className="mt-2 px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700"
              >
                Unregister
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyRegisteredEvents;
