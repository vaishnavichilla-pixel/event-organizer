// src/pages/ViewRegistrations.js
import React, { useEffect, useState } from 'react';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import { db } from '../firebase';

const ViewRegistrations = () => {
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRegistrations = async () => {
      try {
        const q = query(collection(db, 'registrations'), orderBy('timestamp', 'desc'));
        const querySnapshot = await getDocs(q);
        const data = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setRegistrations(data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching registrations:', error);
        setLoading(false);
      }
    };

    fetchRegistrations();
  }, []);

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <h2 className="text-2xl font-bold mb-4 text-center">📋 Student Registrations</h2>

      {loading ? (
        <p className="text-center text-gray-600">Loading registrations...</p>
      ) : registrations.length === 0 ? (
        <p className="text-center text-red-500">No registrations found.</p>
      ) : (
        <div className="space-y-4">
          {registrations.map((reg) => (
            <div
              key={reg.id}
              className="bg-white rounded-lg shadow-md p-4 border border-gray-200"
            >
              <p><strong>👤 Student:</strong> {reg.studentName}</p>
              <p><strong>📅 Event:</strong> {reg.eventName}</p>
              <p><strong>🏛️ Club ID:</strong> {reg.clubId}</p>
              <p className="text-sm text-gray-500">
                ⏰ Registered on: {reg.timestamp?.toDate().toLocaleString()}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ViewRegistrations;
