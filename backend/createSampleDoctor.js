const mongoose = require('mongoose');
const Doctor = require('./models/Doctor');
require('dotenv').config();

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/healthcare', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected'))
.catch(err => console.error('MongoDB connection error:', err));

// Create sample doctor
const createSampleDoctor = async () => {
  try {
    // Check if doctor already exists
    const existingDoctor = await Doctor.findOne({ doctorId: 'DOC001' });
    if (existingDoctor) {
      console.log('Sample doctor already exists');
      return;
    }

    // Create sample doctor
    const sampleDoctor = new Doctor({
      doctorId: 'DOC001',
      password: 'password123',
      name: 'Dr. John Smith',
      email: 'dr.john@hospital.com',
      specialization: 'General Medicine',
      phoneNumber: '1234567890'
    });

    await sampleDoctor.save();
    console.log('Sample doctor created successfully!');
    console.log('Login credentials:');
    console.log('Doctor ID: DOC001');
    console.log('Password: password123');
    
  } catch (error) {
    console.error('Error creating sample doctor:', error);
  } finally {
    mongoose.connection.close();
  }
};

createSampleDoctor();
