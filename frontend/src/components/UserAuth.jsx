import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const UserAuth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    aadharNumber: '',
    phoneNumber: '',
    address: '',
    dateOfBirth: '',
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      const endpoint = isLogin ? '/api/user/login' : '/api/user/register';
      const dataToSend = isLogin 
        ? { aadharNumber: formData.aadharNumber, password: formData.password }
        : formData;

      const response = await axios.post(endpoint, dataToSend);
      setSuccess(isLogin ? 'Login successful!' : 'Registration successful!');
      
      if (isLogin) {
        // Handle successful login (redirect to dashboard)
        console.log('User logged in:', response.data);
      } else {
        // Switch to login form after successful registration
        setIsLogin(true);
        setFormData({
          name: '',
          aadharNumber: '',
          phoneNumber: '',
          address: '',
          dateOfBirth: '',
          email: '',
          password: ''
        });
      }
    } catch (error) {
      setError(error.response?.data?.message || `${isLogin ? 'Login' : 'Registration'} failed`);
    }
  };

  const toggleForm = () => {
    setIsLogin(!isLogin);
    setError('');
    setSuccess('');
    setFormData({
      name: '',
      aadharNumber: '',
      phoneNumber: '',
      address: '',
      dateOfBirth: '',
      email: '',
      password: ''
    });
  };

  return (
    <div className="container">
      <div className="form-container">
        <Link to="/">
          <button className="back-btn">← Back to Home</button>
        </Link>
        
        <h2>{isLogin ? 'User Login' : 'User Registration'}</h2>
        
        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <>
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Enter your full name"
                />
              </div>

              <div className="form-group">
                <label htmlFor="phoneNumber">Phone Number</label>
                <input
                  type="tel"
                  id="phoneNumber"
                  name="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={handleChange}
                  required
                  placeholder="Enter your phone number"
                />
              </div>

              <div className="form-group">
                <label htmlFor="address">Address</label>
                <input
                  type="text"
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  required
                  placeholder="Enter your address"
                />
              </div>

              <div className="form-group">
                <label htmlFor="dateOfBirth">Date of Birth</label>
                <input
                  type="date"
                  id="dateOfBirth"
                  name="dateOfBirth"
                  value={formData.dateOfBirth}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email ID</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="Enter your email"
                />
              </div>
            </>
          )}

          <div className="form-group">
            <label htmlFor="aadharNumber">Aadhar Card Number</label>
            <input
              type="text"
              id="aadharNumber"
              name="aadharNumber"
              value={formData.aadharNumber}
              onChange={handleChange}
              required
              placeholder="Enter your 12-digit Aadhar number"
              maxLength="12"
              pattern="[0-9]{12}"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">{isLogin ? 'Password' : 'Set Password'}</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              placeholder={isLogin ? 'Enter your password' : 'Create a password'}
            />
          </div>

          {error && <div className="error">{error}</div>}
          {success && <div className="success">{success}</div>}

          <button type="submit" className="submit-btn">
            {isLogin ? 'Login' : 'Register'}
          </button>
        </form>

        <div className="switch-form">
          {isLogin ? (
            <p>
              Don't have an account?{' '}
              <button type="button" onClick={toggleForm}>
                Register here
              </button>
            </p>
          ) : (
            <p>
              Already have an account?{' '}
              <button type="button" onClick={toggleForm}>
                Login here
              </button>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserAuth;
