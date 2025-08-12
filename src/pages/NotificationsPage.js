import React, { useEffect, useState } from 'react';
import { collection, query, where, orderBy, onSnapshot, updateDoc, doc } from 'firebase/firestore';
import { db, auth } from '../firebase';

function NotificationsPage() {
  const [notifications, setNotifications] = useState([]);
  const userId = auth.currentUser?.uid;

  useEffect(() => {
    if (!userId) return;

    const q = query(
      collection(db, 'notifications'),
      where('userId', '==', userId),
      orderBy('timestamp', 'desc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const notifs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setNotifications(notifs);
    });

    return () => unsubscribe();
  }, [userId]);

  const markAsRead = async (notifId) => {
    try {
      await updateDoc(doc(db, 'notifications', notifId), { read: true });
    } catch (error) {
      console.error('Error marking notification as read:', error);
      alert('Failed to mark as read. Try again.');
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h2 className="text-3xl font-bold mb-6">Your Notifications</h2>
      {notifications.length === 0 ? (
        <p className="text-gray-600">No notifications yet. Keep calm and wait for updates! ☕️</p>
      ) : (
        <ul>
          {notifications.map((notif) => (
            <li
              key={notif.id}
              onClick={() => markAsRead(notif.id)}
              className={`cursor-pointer p-4 mb-3 rounded shadow ${
                notif.read ? 'bg-gray-100 text-gray-600' : 'bg-yellow-100 font-semibold'
              }`}
              title="Click to mark as read"
            >
              {notif.message}
              <br />
              <small className="text-gray-500">
                {notif.timestamp?.toDate().toLocaleString() || ''}
              </small>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default NotificationsPage;
