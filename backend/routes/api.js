const express = require('express');
const router = express.Router();
const Contact = require('../models/Contact');
const Appointment = require('../models/Appointment');
const Admin = require('../models/Admin');
const { protect } = require('../middleware/auth');
const jwt = require('jsonwebtoken');

// --- CONTACT ROUTES ---
router.post('/contact', async (req, res) => {
  try {
    const { name, email, message } = req.body;
    const contact = await Contact.create({ name, email, message });
    res.status(201).json({ success: true, data: contact });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

router.get('/contact', protect, async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, data: contacts });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

// --- APPOINTMENT ROUTES ---
router.post('/appointments', async (req, res) => {
  try {
    const { name, email, phone, service, date, time } = req.body;
    const appointment = await Appointment.create({ name, email, phone, service, date, time });
    res.status(201).json({ success: true, data: appointment });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

router.get('/appointments', protect, async (req, res) => {
  try {
    const appointments = await Appointment.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, data: appointments });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

// --- ADMIN AUTH ROUTES ---
// Default setup for admin if none exists (just for portfolio/testing purposes)
router.post('/admin/setup', async (req, res) => {
  try {
    const existingAdmin = await Admin.findOne({ username: 'admin' });
    if (existingAdmin) {
      return res.status(400).json({ message: 'Admin already exists' });
    }
    const admin = await Admin.create({ username: 'admin', password: 'password123' });
    res.status(201).json({ success: true, message: 'Admin created', username: admin.username });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post('/admin/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    const admin = await Admin.findOne({ username });

    if (admin && (await admin.matchPassword(password))) {
      const token = jwt.sign({ id: admin._id }, process.env.JWT_SECRET || 'your_jwt_secret_key', {
        expiresIn: '30d',
      });
      res.json({ success: true, token });
    } else {
      res.status(401).json({ success: false, message: 'Invalid credentials' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// --- AI MOCK ROUTES ---
router.post('/ai/advisor', async (req, res) => {
  const { skinType, hairType, concern } = req.body;
  // Mock AI Logic
  setTimeout(() => {
    res.json({
      success: true,
      recommendation: `For ${skinType} skin and ${concern}, we highly recommend our Signature Glow Facial. To manage your ${hairType} hair, our Keratin Treatment paired with a hydrating mask will work wonders.`
    });
  }, 1500); // simulate delay
});

router.post('/ai/hairstyle', async (req, res) => {
  const { faceShape } = req.body;
  setTimeout(() => {
    let suggestions = [];
    if (faceShape === 'round') suggestions = ['Long Layers', 'Side-Swept Bangs', 'Pixie Cut'];
    else if (faceShape === 'oval') suggestions = ['Blunt Bob', 'Shoulder-Length Waves', 'Curtain Bangs'];
    else if (faceShape === 'square') suggestions = ['Soft Layers', 'Wavy Shag', 'Short Bob'];
    else suggestions = ['Classic Blowout', 'Textured Lob'];

    res.json({
      success: true,
      suggestions,
      message: `Based on your ${faceShape} face shape, these styles will beautifully frame your features.`
    });
  }, 2000);
});

router.post('/ai/skin', async (req, res) => {
  // Simulate image processing
  setTimeout(() => {
    res.json({
      success: true,
      diagnosis: 'Mildly Dehydrated',
      recommendations: [
        'Hydrating Hyaluronic Acid Serum',
        'Gentle Exfoliation (1-2 times a week)',
        'Our Luxury Spa Hydration Facial'
      ]
    });
  }, 2500);
});

module.exports = router;
