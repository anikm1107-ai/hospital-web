const express = require('express');
const cors = require('cors');
require('dotenv').config();

const otpRoutes = require('./src/routes/otpRoutes');
const userRoutes = require('./src/routes/userRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:3000'],
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/otp', otpRoutes);
app.use('/api/users', userRoutes);

// Test route
app.get('/api/test', (req, res) => {
  res.json({ message: "Backend is running with Resend!" });
});

// Start server
app.listen(PORT, () => {
  console.log(`\n🚀 Server running on http://localhost:${PORT}`);
  console.log(`📧 Resend email service configured`);
  console.log(`📝 From email: ${process.env.FROM_EMAIL}`);
  console.log(`✨ Ready to send OTPs!\n`);
});