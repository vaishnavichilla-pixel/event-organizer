// 📁 Login.js
import React, { useState } from "react";
import { auth, db } from "../firebase";
import { signInWithEmailAndPassword, signOut } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { useNavigate, useLocation } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const location = useLocation();
  const roleFromHome = location.state?.role; // organiser or student

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const uid = userCredential.user.uid;

      // 🚀 Email verification check removed for instant login

      // ✅ Role check from Firestore
      const userDoc = await getDoc(doc(db, "users", uid));
      if (!userDoc.exists()) throw new Error("User data not found in database.");

      const storedRole = (userDoc.data().role || "").toLowerCase();
      const selectedRole = (roleFromHome || "").toLowerCase();

      console.log("Stored role in Firestore:", storedRole, "Role from homepage:", selectedRole);

      if (storedRole !== selectedRole) {
        await signOut(auth);
        throw new Error(`You are registered as ${storedRole}, not ${selectedRole}.`);
      }

      // ✅ Redirect based on role
      if (storedRole === "organiser") {
        navigate("/organiser-dashboard");
      } else {
        navigate("/student-dashboard");
      }

    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="flex flex-col items-center gap-4 p-8">
      <h2 className="text-2xl font-bold">Login as {roleFromHome}</h2>
      <form onSubmit={handleLogin} className="flex flex-col gap-3 w-80">
        <input 
          type="email" 
          placeholder="Email" 
          value={email} 
          onChange={(e) => setEmail(e.target.value)} 
          required 
          className="p-2 border rounded"
        />
        <input 
          type="password" 
          placeholder="Password" 
          value={password} 
          onChange={(e) => setPassword(e.target.value)} 
          required 
          className="p-2 border rounded"
        />
        <button type="submit" className="bg-green-600 text-white py-2 rounded">
          Login
        </button>
      </form>
    </div>
  );
}

export default Login;
