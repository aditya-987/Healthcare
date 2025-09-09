import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const DoctorLogin = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    doctorId: '',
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
      // Demo login for testing (remove this when MongoDB is working)
      if (formData.doctorId === 'DOC001' && formData.password === 'password123') {
        const mockResponse = {
          data: {
            success: true,
            token: 'demo-token-123',
            doctor: {
              id: '1',
              doctorId: 'DOC001',
              name: 'Dr. John Smith',
              email: 'dr.john@hospital.com',
              specialization: 'General Medicine'
            }
          }
        };
        
        setSuccess('Login successful!');
        
        // Store token and doctor data in localStorage
        localStorage.setItem('doctorToken', mockResponse.data.token);
        localStorage.setItem('doctorData', JSON.stringify(mockResponse.data.doctor));
        
        // Redirect to doctor dashboard
        setTimeout(() => {
          navigate('/doctor-dashboard');
        }, 1000);
        
        console.log('Doctor logged in:', mockResponse.data);
        return;
      }

      // Real API call (uncomment when MongoDB is working)
      const response = await axios.post('/api/doctor/login', formData);
      setSuccess('Login successful!');
      
      // Store token and doctor data in localStorage
      localStorage.setItem('doctorToken', response.data.token);
      localStorage.setItem('doctorData', JSON.stringify(response.data.doctor));
      
      // Redirect to doctor dashboard
      setTimeout(() => {
        navigate('/doctor-dashboard');
      }, 1000);
      
      console.log('Doctor logged in:', response.data);
    } catch (error) {
      setError(error.response?.data?.message || 'Invalid credentials. Try: DOC001 / password123 for demo');
    }
  };

  return (
    <div className="container">
      <div className="form-container">
        <Link to="/">
          <button className="back-btn">← Back to Home</button>
        </Link>
        
        <h2>Doctor Login</h2>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="doctorId">Doctor ID</label>
            <input
              type="text"
              id="doctorId"
              name="doctorId"
              value={formData.doctorId}
              onChange={handleChange}
              required
              placeholder="Enter your doctor ID"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              placeholder="Enter your password"
            />
          </div>

          {error && <div className="error">{error}</div>}
          {success && <div className="success">{success}</div>}

          <button type="submit" className="submit-btn">
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default DoctorLogin;
