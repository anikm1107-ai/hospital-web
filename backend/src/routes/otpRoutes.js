const express = require('express');
const router = express.Router();
const { sendOTP, verifyOTP } = require('../services/otpService');
const pool = require('../config/db');
router.post('/send-otp', async (req, res) => {
  const { email } = req.body;
  
  if (!email) {
    return res.status(400).json({ success: false, message: 'Email required' });
  }
  
  const result = await sendOTP(email);
  
  if (result.success) {
    res.json(result);
  } else {
    res.status(429).json(result);
  }
});

router.post('/verify-otp', (req, res) => {
  const { email, otp } = req.body;
  
  if (!email || !otp) {
    return res.status(400).json({ success: false, message: 'Email and OTP required' });
  }
  
  const result = verifyOTP(email, otp);
  
  if (result.valid) {
    // After successful OTP verification, also call the verify-email endpoint
    // Or you can import and call directly
    res.json({ 
      valid: true, 
      message: 'OTP verified successfully!',
      emailVerified: true 
    });
  } else {
    res.status(400).json(result);
  }
});

module.exports = router;