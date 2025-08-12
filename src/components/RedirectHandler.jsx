import { useEffect } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth, db } from "../firebase";
import { doc, getDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

const RedirectHandler = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        const userRef = doc(db, "users", currentUser.uid);
        const userSnap = await getDoc(userRef);
        const userData = userSnap.data();

        if (userData?.role === "student") {
          navigate("/student-dashboard");
        } else if (userData?.role === "organiser") {
          navigate("/organiser-dashboard");
        }
      }
    });

    return () => unsubscribe();
  }, [navigate]);

  return null;
};

export default RedirectHandler;
