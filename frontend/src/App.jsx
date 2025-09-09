import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Homepage from './components/Homepage.jsx';
import DoctorLogin from './components/DoctorLogin.jsx';
import UserAuth from './components/UserAuth.jsx';
import DoctorDashboard from './components/DoctorDashboard.jsx';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/doctor-login" element={<DoctorLogin />} />
          <Route path="/user-auth" element={<UserAuth />} />
          <Route path="/doctor-dashboard" element={<DoctorDashboard />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
