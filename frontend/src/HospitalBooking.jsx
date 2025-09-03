import React, { useState } from "react";
import "./HospitalBooking.css";

const HospitalBooking = () => {
  const [user, setUser] = useState(null); // null = not logged in
  const [loginData, setLoginData] = useState({ username: "", password: "" });
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    email: "",
    age: "",
    gender: "",
    reason: "",
    department: "",
    doctor: "",
    date: "",
    slot: "",
  });
  const [appointments, setAppointments] = useState([]); // for doctor view

  // Handle login input
  const handleLoginChange = (e) => {
    setLoginData({ ...loginData, [e.target.name]: e.target.value });
  };

  // Handle login
  const handleLogin = (e) => {
    e.preventDefault();
    if (loginData.username === "patient" && loginData.password === "1234") {
      setUser("patient");
    } else if (loginData.username === "doctor" && loginData.password === "5678") {
      setUser("doctor");
    } else {
      alert("❌ Invalid login! Try again.");
    }
  };

  // Handle form input
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    const newAppointment = { ...formData };
    setAppointments([...appointments, newAppointment]);
    alert(`✅ Appointment Confirmed for ${formData.name}`);
    setFormData({
      name: "",
      mobile: "",
      email: "",
      age: "",
      gender: "",
      reason: "",
      department: "",
      doctor: "",
      date: "",
      slot: "",
    });
  };

  // Logout
  const handleLogout = () => {
    setUser(null);
    setLoginData({ username: "", password: "" });
  };

  return (
    <div className="booking-container">
      <header>
        <h1>🏥 CityCare Hospital</h1>
        <p>Appointment Booking System</p>
      </header>

      {/* Login Page */}
      {!user && (
        <form className="booking-form" onSubmit={handleLogin}>
          <h2>Login</h2>
          <input
            type="text"
            name="username"
            placeholder="Enter Username"
            value={loginData.username}
            onChange={handleLoginChange}
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Enter Password"
            value={loginData.password}
            onChange={handleLoginChange}
            required
          />
          <button type="submit">Login</button>
        </form>
      )}

      {/* Patient Form */}
      {user === "patient" && (
        <>
          <button onClick={handleLogout} style={{ marginBottom: "15px" }}>
            🔙 Logout
          </button>
          <form className="booking-form" onSubmit={handleSubmit}>
            <h2>Book Your Appointment</h2>
            <input
              type="text"
              name="name"
              placeholder="Patient Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <input
              type="tel"
              name="mobile"
              placeholder="10-digit Mobile"
              pattern="[0-9]{10}"
              value={formData.mobile}
              onChange={handleChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <input
              type="number"
              name="age"
              placeholder="Age"
              value={formData.age}
              onChange={handleChange}
              required
            />
            <select name="gender" value={formData.gender} onChange={handleChange} required>
              <option value="">Select Gender</option>
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>
            <textarea
              name="reason"
              placeholder="Reason for Appointment"
              value={formData.reason}
              onChange={handleChange}
              required
            />
            <select name="department" value={formData.department} onChange={handleChange} required>
              <option value="">Select Department</option>
              <option>Cardiology</option>
              <option>Neurology</option>
              <option>Orthopedics</option>
              <option>Pediatrics</option>
            </select>
            <select name="doctor" value={formData.doctor} onChange={handleChange} required>
              <option value="">Select Doctor</option>
              <option>Dr. John Smith</option>
              <option>Dr. Priya Patel</option>
              <option>Dr. David Lee</option>
            </select>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
            />
            <select name="slot" value={formData.slot} onChange={handleChange} required>
              <option value="">Select Slot</option>
              <option>09:00 AM - 10:00 AM</option>
              <option>11:00 AM - 12:00 PM</option>
              <option>02:00 PM - 03:00 PM</option>
              <option>04:00 PM - 05:00 PM</option>
            </select>

            <button type="submit">Confirm Booking</button>
          </form>
        </>
      )}

      {/* Doctor View */}
      {user === "doctor" && (
        <>
          <button onClick={handleLogout} style={{ marginBottom: "15px" }}>
            🔙 Logout
          </button>
          <div className="booking-form">
            <h2>Doctor's Dashboard</h2>
            {appointments.length === 0 ? (
              <p>No appointments booked yet.</p>
            ) : (
              <ul>
                {appointments.map((appt, index) => (
                  <li key={index}>
                    <strong>{appt.name}</strong> ({appt.age}, {appt.gender})  
                    — {appt.department} with {appt.doctor} on {appt.date} at {appt.slot}  
                    📞 {appt.mobile}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default HospitalBooking;
