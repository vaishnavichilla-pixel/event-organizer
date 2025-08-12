import React, { useState } from 'react';

const JoinClubForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    club: '',
    reason: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form Submitted:', formData);
    alert("Thank you for joining! 🎉 We'll reach out soon.");
    setFormData({ name: '', email: '', club: '', reason: '' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-pink-200 via-purple-200 to-blue-200 p-8">
      <div className="max-w-xl mx-auto bg-white p-6 rounded-2xl shadow-lg">
        <h2 className="text-3xl font-bold text-center mb-4">💌 Join a Club</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="name"
            placeholder="Your Full Name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border rounded-lg"
          />
          <input
            type="email"
            name="email"
            placeholder="Your College Email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border rounded-lg"
          />
          <input
            type="text"
            name="club"
            placeholder="Which Club Do You Want to Join?"
            value={formData.club}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border rounded-lg"
          />
          <textarea
            name="reason"
            placeholder="Why do you want to join?"
            value={formData.reason}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border rounded-lg"
            rows="4"
          />
          <button
            type="submit"
            className="w-full bg-purple-500 text-white py-2 rounded-lg hover:bg-purple-600 transition"
          >
            ✨ Submit Application
          </button>
        </form>
      </div>
    </div>
  );
};

export default JoinClubForm;
