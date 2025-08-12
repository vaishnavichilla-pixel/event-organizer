import React from "react";
import { useNavigate } from "react-router-dom";
import "./HomePage.css"; // We'll create this for animation

function HomePage() {
  const navigate = useNavigate();

  const goToLogin = (role) => {
    navigate("/login", { state: { role } });
  };

  const goToSignup = (role) => {
    navigate("/signup", { state: { role } });
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {/* ===== Heading ===== */}
      <header className="py-6 bg-gradient-to-r from-blue-700 to-purple-700 text-center shadow-lg relative z-10">
  <h1 className="text-4xl font-bold text-white drop-shadow-[2px_2px_4px_rgba(0,0,0,0.6)]">
    Event Management
  </h1>
  <p className="text-lg mt-2 text-white drop-shadow-[1px_1px_3px_rgba(0,0,0,0.5)]">
    Organise. Participate. Celebrate.
  </p>
</header>


      {/* ===== Auto-Scrolling Carousel ===== */}
      <section className="w-full overflow-hidden bg-white relative z-0">
        <div className="flex animate-scroll gap-4">
          <img src="https://tse4.mm.bing.net/th/id/OIP.rlEudUNXPLTGaB-39aHr_wHaE8?pid=Api&P=0&h=180" alt="Event 1" className="h-64 flex-shrink-0 rounded-lg object-cover" />
          <img src="https://tse1.mm.bing.net/th/id/OIP.QNsxmNGCsYsL73gJEiWZawHaE8?pid=Api&P=0&h=180" alt="Event 2" className="h-64 flex-shrink-0 rounded-lg object-cover" />
          <img src="https://tse4.mm.bing.net/th/id/OIP.Qkzy1TM_WTIRyHpxdaoOVQHaD3?pid=Api&P=0&h=180" alt="Event 3" className="h-64 flex-shrink-0 rounded-lg object-cover" />
          {/* Duplicate for smooth looping */}
          <img src="https://tse4.mm.bing.net/th/id/OIP.rlEudUNXPLTGaB-39aHr_wHaE8?pid=Api&P=0&h=180" alt="Event 1" className="h-64 flex-shrink-0 rounded-lg object-cover" />
          <img src="https://tse1.mm.bing.net/th/id/OIP.QNsxmNGCsYsL73gJEiWZawHaE8?pid=Api&P=0&h=180" alt="Event 2" className="h-64 flex-shrink-0 rounded-lg object-cover" />
          <img src="https://tse4.mm.bing.net/th/id/OIP.Qkzy1TM_WTIRyHpxdaoOVQHaD3?pid=Api&P=0&h=180" alt="Event 3" className="h-64 flex-shrink-0 rounded-lg object-cover" />
        </div>
      </section>

      {/* ===== Clubs Section ===== */}
      <section className="p-8">
        <h2 className="text-3xl font-bold text-center mb-6">Our College Clubs</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          <div className="bg-white p-4 rounded-lg shadow-md text-center hover:shadow-lg transition">
            <h3 className="text-xl font-semibold">Drama Club 🎭</h3>
            <p>President: Alice Johnson</p>
            <p>Vice President: Bob Smith</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-md text-center hover:shadow-lg transition">
            <h3 className="text-xl font-semibold">Robotics Club 🤖</h3>
            <p>President: Charlie Lee</p>
            <p>Vice President: Dana White</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow-md text-center hover:shadow-lg transition">
            <h3 className="text-xl font-semibold">Music Club 🎶</h3>
            <p>President: Ethan Brown</p>
            <p>Vice President: Fiona Green</p>
          </div>
        </div>
      </section>

      {/* ===== Login Buttons ===== */}
      <section className="flex flex-col sm:flex-row justify-center gap-4 p-4">
        <button
          onClick={() => goToLogin("organiser")}
          className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow-md hover:bg-blue-700"
        >
          Login as Organiser
        </button>
        <button
          onClick={() => goToLogin("student")}
          className="px-6 py-3 bg-green-600 text-white rounded-lg shadow-md hover:bg-green-700"
        >
          Login as Student
        </button>
      </section>

      {/* ===== Signup Buttons ===== */}
      <section className="flex flex-col sm:flex-row justify-center gap-4 pb-10">
        <button
          onClick={() => goToSignup("organiser")}
          className="px-6 py-3 bg-purple-600 text-white rounded-lg shadow-md hover:bg-purple-700"
        >
          Signup as Organiser
        </button>
        <button
          onClick={() => goToSignup("student")}
          className="px-6 py-3 bg-orange-600 text-white rounded-lg shadow-md hover:bg-orange-700"
        >
          Signup as Student
        </button>
      </section>
    </div>
  );
}

export default HomePage;
