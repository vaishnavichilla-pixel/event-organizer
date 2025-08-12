// Import the functions you need from the SDKs you need
import { getFirestore } from "firebase/firestore";
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCFU2vhKfEjb4A8AbMXnBx2rEraraRvCF0",
  authDomain: "event-organizer-portal.firebaseapp.com",
  projectId: "event-organizer-portal",
  storageBucket: "event-organizer-portal.firebasestorage.app",
  messagingSenderId: "311794218252",
  appId: "1:311794218252:web:0769ca51a40c1740e9c529"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export {auth, db};