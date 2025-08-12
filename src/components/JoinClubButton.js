// 📁 components/JoinClubButton.js
import React, { useEffect, useState } from 'react';
import { doc, getDoc, updateDoc, arrayUnion, arrayRemove } from 'firebase/firestore';
import { auth, db } from '../firebase';

function JoinClubButton({ clubId }) {
  const [joined, setJoined] = useState(false);
  const [loading, setLoading] = useState(true);
  const user = auth.currentUser;

  useEffect(() => {
    const checkJoinedStatus = async () => {
      if (!user) return;
      const userRef = doc(db, 'users', user.uid);
      const userSnap = await getDoc(userRef);
      const data = userSnap.data();
      setJoined(data?.joinedClubs?.includes(clubId));
      setLoading(false);
    };

    checkJoinedStatus();
  }, [clubId, user]);

  const handleToggleJoin = async () => {
    const userRef = doc(db, 'users', user.uid);
    if (joined) {
      await updateDoc(userRef, {
        joinedClubs: arrayRemove(clubId),
      });
      setJoined(false);
    } else {
      await updateDoc(userRef, {
        joinedClubs: arrayUnion(clubId),
      });
      setJoined(true);
    }
  };

  if (loading) return <p>⏳ Checking...</p>;

  return (
    <button
      onClick={handleToggleJoin}
      className={`px-3 py-1 rounded-full font-semibold text-white transition ${
        joined ? 'bg-green-600 hover:bg-green-700' : 'bg-blue-600 hover:bg-blue-700'
      }`}
    >
      {joined ? '✅ Joined' : '🤝 Join Club'}
    </button>
  );
}

export default JoinClubButton;
