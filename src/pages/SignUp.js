// 📁 Signup.js
import React, { useState } from "react";
import { auth, db } from "../firebase";
import { createUserWithEmailAndPassword, sendEmailVerification } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { useNavigate, useLocation } from "react-router-dom";

function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const location = useLocation();
  const role = location.state?.role; // organiser or student

  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);

      // Save role in Firestore
      await setDoc(doc(db, "users", userCredential.user.uid), { email, role });

      // Send email verification
      await sendEmailVerification(userCredential.user);

      alert("Signup successful! Please check your email to verify your account.");
      navigate("/login", { state: { role } });
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="flex flex-col items-center gap-4 p-8">
      <h2 className="text-2xl font-bold">Signup as {role}</h2>
      <form onSubmit={handleSignup} className="flex flex-col gap-3 w-80">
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
        <button type="submit" className="bg-blue-600 text-white py-2 rounded">
          Signup
        </button>
      </form>
    </div>
  );
}

export default Signup;
