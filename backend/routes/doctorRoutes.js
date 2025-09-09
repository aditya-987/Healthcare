const express = require('express');
const jwt = require('jsonwebtoken');
const { body, validationResult } = require('express-validator');
const Doctor = require('../models/Doctor');

const router = express.Router();

// Doctor Login
router.post('/login', [
  body('doctorId').notEmpty().withMessage('Doctor ID is required'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters')
], async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { doctorId, password } = req.body;

    // Find doctor by doctorId
    const doctor = await Doctor.findOne({ doctorId });
    if (!doctor) {
      return res.status(401).json({
        success: false,
        message: 'Invalid doctor ID or password'
      });
    }

    // Check if doctor is active
    if (!doctor.isActive) {
      return res.status(401).json({
        success: false,
        message: 'Doctor account is deactivated'
      });
    }

    // Verify password
    const isPasswordValid = await doctor.comparePassword(password);
    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: 'Invalid doctor ID or password'
      });
    }

    // Generate JWT token
    const token = jwt.sign(
      { 
        doctorId: doctor._id,
        role: 'doctor'
      },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN }
    );

    res.status(200).json({
      success: true,
      message: 'Login successful',
      token,
      doctor: {
        id: doctor._id,
        doctorId: doctor.doctorId,
        name: doctor.name,
        email: doctor.email,
        specialization: doctor.specialization
      }
    });

  } catch (error) {
    console.error('Doctor login error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

// Create a new doctor (for admin purposes)
router.post('/register', [
  body('doctorId').notEmpty().withMessage('Doctor ID is required'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  body('name').notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('specialization').notEmpty().withMessage('Specialization is required'),
  body('phoneNumber').notEmpty().withMessage('Phone number is required')
], async (req, res) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { doctorId, password, name, email, specialization, phoneNumber } = req.body;

    // Check if doctor already exists
    const existingDoctor = await Doctor.findOne({ 
      $or: [{ doctorId }, { email }] 
    });

    if (existingDoctor) {
      return res.status(400).json({
        success: false,
        message: 'Doctor with this ID or email already exists'
      });
    }

    // Create new doctor
    const newDoctor = new Doctor({
      doctorId,
      password,
      name,
      email,
      specialization,
      phoneNumber
    });

    await newDoctor.save();

    res.status(201).json({
      success: true,
      message: 'Doctor registered successfully',
      doctor: {
        id: newDoctor._id,
        doctorId: newDoctor.doctorId,
        name: newDoctor.name,
        email: newDoctor.email,
        specialization: newDoctor.specialization
      }
    });

  } catch (error) {
    console.error('Doctor registration error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
});

module.exports = router;
