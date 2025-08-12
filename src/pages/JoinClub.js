// src/pages/JoinClub.js
import React, { useEffect, useState } from 'react';
import { collection, getDocs, doc, updateDoc, arrayUnion } from 'firebase/firestore';
import { db, auth } from '../firebase';
import { useNavigate } from 'react-router-dom';

const JoinClub = () => {
  const [clubs, setClubs] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchClubs = async () => {
      const querySnapshot = await getDocs(collection(db, 'clubs'));
      const clubList = [];
      querySnapshot.forEach((doc) => {
        clubList.push({ id: doc.id, ...doc.data() });
      });
      setClubs(clubList);
    };

    fetchClubs();
  }, []);

  const handleJoin = async (clubId) => {
    const user = auth.currentUser;
    if (user) {
      const userRef = doc(db, 'students', user.uid);
      await updateDoc(userRef, {
        joinedClubs: arrayUnion(clubId),
      });
      alert('Club joined successfully! 🎉');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-100 via-purple-100 to-pink-100 p-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-8 text-purple-700">🎓 Join a Club</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {clubs.map((club) => (
            <div
              key={club.id}
              className="bg-white p-6 rounded-2xl shadow-lg border-l-4 border-blue-400 hover:shadow-xl transition"
            >
              <h2 className="text-xl font-semibold mb-2">{club.emoji} {club.name}</h2>
              <p className="text-sm mb-1">👑 President: {club.president}</p>
              <p className="text-sm mb-3">👥 Vice President: {club.vicePresident}</p>
              <button
                onClick={() => handleJoin(club.id)}
                className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-full text-sm"
              >
                Join Club
              </button>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <button
            onClick={() => navigate('/')}
            className="mt-6 text-blue-600 hover:underline font-medium"
          >
            ← Back to Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default JoinClub;
