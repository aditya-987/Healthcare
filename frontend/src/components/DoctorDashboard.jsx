import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const DoctorDashboard = () => {
  const navigate = useNavigate();
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [healthCardId, setHealthCardId] = useState('');

  // Mock data for demonstration - this would come from your API
  const [recentPatients] = useState([
    {
      id: 1,
      name: 'Aditya Singh',
      healthCardId: 'HC-2024-001234',
      dateOfBirth: 'January 19, 2006',
      contact: '+91 123-4567',
      email: 'aditya@gmail.com',
      address: '123 Main St, City, State',
      medicalHistory: [
        {
          type: 'General Checkup',
          date: 'March 15, 2024',
          doctor: 'Dr. Smith',
          status: 'Completed'
        },
        {
          type: 'Blood Test',
          date: 'March 10, 2024',
          doctor: 'Lab',
          status: 'Normal'
        },
        {
          type: 'Cardiology Consultation',
          date: 'March 8, 2024',
          doctor: 'Dr. Johnson',
          status: 'Follow-up needed'
        }
      ]
    },
    {
      id: 2,
      name: 'Puskar Kumar',
      healthCardId: 'HC-2024-001235',
      dateOfBirth: 'June 22, 1990',
      contact: '+1 (555) 987-6543',
      email: 'puskar@email.com',
      address: '456 Oak St, City, State',
      medicalHistory: []
    },
    {
      id: 3,
      name: 'Ashish Pandey',
      healthCardId: 'HC-2024-001236',
      dateOfBirth: 'September 3, 1978',
      contact: '+1 (555) 456-7890',
      email: 'ashish@email.com',
      address: '789 Pine St, City, State',
      medicalHistory: []
    }
  ]);

  useEffect(() => {
    // Check if doctor is authenticated
    const token = localStorage.getItem('doctorToken');
    if (!token) {
      navigate('/doctor-login');
    }
    
    // Set default selected patient
    if (recentPatients.length > 0) {
      setSelectedPatient(recentPatients[0]);
    }
  }, [navigate, recentPatients]);

  const handleLogout = () => {
    localStorage.removeItem('doctorToken');
    localStorage.removeItem('doctorData');
    navigate('/');
  };

  const handlePatientSelect = (patient) => {
    setSelectedPatient(patient);
  };

  const handleSearch = () => {
    if (healthCardId.trim()) {
      const patient = recentPatients.find(p => 
        p.healthCardId.toLowerCase().includes(healthCardId.toLowerCase())
      );
      if (patient) {
        setSelectedPatient(patient);
      } else {
        alert('Patient not found');
      }
    }
  };

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'completed':
        return '#28a745';
      case 'normal':
        return '#28a745';
      case 'follow-up needed':
        return '#ffc107';
      default:
        return '#6c757d';
    }
  };

  return (
    <div className="doctor-dashboard">
      <div className="dashboard-header">
        <div className="header-content">
          <h1>👨‍⚕️ Doctor's Portal</h1>
          <p>Patient Management System</p>
        </div>
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>

      <div className="dashboard-content">
        <div className="left-panel">
          <div className="search-section">
            <h3>🔍 Patient Search</h3>
            <div className="search-box">
              <label>Health Card ID</label>
              <input
                type="text"
                value={healthCardId}
                onChange={(e) => setHealthCardId(e.target.value)}
                placeholder="HC-2024-001234"
                className="health-card-input"
              />
              <button className="search-btn" onClick={handleSearch}>
                🔍 Search Patient
              </button>
            </div>
          </div>

          <div className="recent-patients">
            <h3>Recent Patients</h3>
            <div className="patient-list">
              {recentPatients.map((patient) => (
                <div
                  key={patient.id}
                  className={`patient-item ${selectedPatient?.id === patient.id ? 'active' : ''}`}
                  onClick={() => handlePatientSelect(patient)}
                >
                  <div className="patient-name">{patient.name}</div>
                  <div className="patient-id">{patient.healthCardId}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="right-panel">
          {selectedPatient ? (
            <>
              <div className="patient-details">
                <h3>👤 Patient Details</h3>
                <div className="details-grid">
                  <div className="detail-item">
                    <span className="detail-label">👤 Name</span>
                    <span className="detail-value">{selectedPatient.name}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">🆔 Health Card ID</span>
                    <span className="detail-value">{selectedPatient.healthCardId}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">📅 Date of Birth</span>
                    <span className="detail-value">{selectedPatient.dateOfBirth}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">📧 Email</span>
                    <span className="detail-value">{selectedPatient.email}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">📞 Contact</span>
                    <span className="detail-value">{selectedPatient.contact}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">🏠 Address</span>
                    <span className="detail-value">{selectedPatient.address}</span>
                  </div>
                </div>
              </div>

              <div className="medical-history">
                <h3>📋 Medical History</h3>
                <div className="history-list">
                  {selectedPatient.medicalHistory.length > 0 ? (
                    selectedPatient.medicalHistory.map((record, index) => (
                      <div key={index} className="history-item">
                        <div className="history-header">
                          <span className="history-type">🕐 {record.type}</span>
                          <span 
                            className="history-status"
                            style={{ backgroundColor: getStatusColor(record.status) }}
                          >
                            {record.status}
                          </span>
                        </div>
                        <div className="history-details">
                          <span>{record.date} - {record.doctor}</span>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="no-history">
                      <p>No medical history available for this patient.</p>
                    </div>
                  )}
                </div>
              </div>
            </>
          ) : (
            <div className="no-patient-selected">
              <p>Select a patient to view details</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DoctorDashboard;
