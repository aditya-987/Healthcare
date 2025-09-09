import React from 'react';
import { Link } from 'react-router-dom';

const Homepage = () => {
  return (
    <div className="homepage">
      <div className="container">
        <h1>Healthcare Management System</h1>
        <p>Choose your role to access the platform</p>
        
        <div className="user-types">
          <div className="user-type-card">
            <h2>👨‍⚕️ Doctor</h2>
            <p>Access your doctor portal to manage patients and appointments</p>
            <Link to="/doctor-login" className="btn">
              Doctor Login
            </Link>
          </div>
          
          <div className="user-type-card">
            <h2>👤 User/Patient</h2>
            <p>Register or login to book appointments and manage your health records</p>
            <Link to="/user-auth" className="btn">
              User Access
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Homepage;
