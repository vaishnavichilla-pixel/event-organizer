import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { auth, db } from "../firebase";
import {
  collection,
  query,
  where,
  getDocs,
  doc,
  getDoc,
} from "firebase/firestore";

const StudentRegistrations = () => {
  const { eventId } = useParams();
  const [eventTitle, setEventTitle] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [registrations, setRegistrations] = useState([]);

  useEffect(() => {
    const fetchRegistrations = async () => {
      try {
        const eventDoc = await getDoc(doc(db, "events", eventId));
        const eventData = eventDoc.data();
        if (eventData) {
          setEventTitle(eventData.title);
          setEventDate(eventData.date + " at " + (eventData.time || "TBD"));
        }

        const q = query(
          collection(db, "registrations"),
          where("eventId", "==", eventId)
        );
        const snapshot = await getDocs(q);

        const regs = await Promise.all(
          snapshot.docs.map(async (docSnap) => {
            const data = docSnap.data();
            const studentRef = doc(db, "users", data.studentId);
            const studentSnap = await getDoc(studentRef);
            const studentData = studentSnap.data();

            return {
              id: docSnap.id,
              ...data,
              studentName: studentData?.name || "Unknown",
              studentEmail: studentData?.email || "No email",
            };
          })
        );

        setRegistrations(regs);
      } catch (err) {
        console.error("Error fetching registrations:", err);
      }
    };

    fetchRegistrations();
  }, [eventId]);

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h2 className="text-3xl font-bold mb-2 text-purple-800">
        📋 Student Registrations
      </h2>
      <h3 className="text-xl font-semibold mb-4">
        {eventTitle} — {eventDate}
      </h3>

      {registrations.length === 0 ? (
        <p className="text-gray-600">No students have registered for this event yet.</p>
      ) : (
        <ul className="list-disc pl-6 space-y-2">
          {registrations.map((reg) => (
            <li key={reg.id}>
              <span className="font-medium">{reg.studentName}</span> ({reg.studentEmail})
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default StudentRegistrations;
