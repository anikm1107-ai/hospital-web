const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('../config/db');
const { sendOTP } = require('../services/otpService');

// Store verified emails temporarily
const verifiedEmails = new Map();
const resetTokens = new Map();
// Endpoint to mark email as verified
router.post('/verify-email', (req, res) => {
  const { email } = req.body;
  
  if (!email) {
    return res.status(400).json({ success: false, message: 'Email is required' });
  }
  
  verifiedEmails.set(email.toLowerCase(), {
    verified: true,
    timestamp: Date.now()
  });
  
  console.log(`✅ Email marked as verified: ${email}`);
  res.json({ success: true, message: 'Email verified successfully' });
});

// LOGIN ENDPOINT - Add this
router.post('/login', async (req, res) => {
  const { email, phone, password } = req.body;
  
  console.log('=================================');
  console.log('Login request received:');
  console.log('Email/Phone:', email || phone);
  console.log('=================================');
  
  // 🔐 SECRET ADMIN LOGIN - ADD THIS CODE 👇
  if (email === "admin@hospital.com" && password === "Admin@123") {
    const token = jwt.sign(
      { id: 1, role: "super_admin", email: "admin@hospital.com", name: "System Administrator" },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '7d' }
    );
    
    return res.json({
      success: true,
      message: "Admin login successful!",
      token: token,
      user: {
        id: 1,
        firstName: "System",
        lastName: "Administrator",
        email: "admin@hospital.com",
        role: "super_admin"
      }
    });
  }

  if (email === "manager@hospital.com" && password === "Manager@456") {
    const token = jwt.sign(
      { id: 2, role: "admin", email: "manager@hospital.com", name: "Hospital Manager" },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '7d' }
    );
    
    return res.json({
      success: true,
      message: "Admin login successful!",
      token: token,
      user: {
        id: 2,
        firstName: "Hospital",
        lastName: "Manager",
        email: "manager@hospital.com",
        role: "admin"
      }
    });
  }
  // 🔐 SECRET ADMIN LOGIN - ADD THIS CODE 👆
  
  // Check if user provided email or phone
  if (!email && !phone) {
    return res.status(400).json({ 
      success: false, 
      message: 'Email or phone number is required' 
    });
  }
  
  // ... rest of your existing code continues
  
  // Check if user provided email or phone
  if (!email && !phone) {
    return res.status(400).json({ 
      success: false, 
      message: 'Email or phone number is required' 
    });
  }
  
  if (!password) {
    return res.status(400).json({ 
      success: false, 
      message: 'Password is required' 
    });
  }
  
  try {
    // Find user by email or phone
    let query = '';
    let params = [];
    
    if (email) {
      query = 'SELECT * FROM users WHERE email = $1';
      params = [email.toLowerCase()];
    } else {
      query = 'SELECT * FROM users WHERE phone = $1';
      params = [phone];
    }
    
    const result = await pool.query(query, params);
    
    if (result.rows.length === 0) {
      console.log('❌ User not found');
      return res.status(401).json({ 
        success: false, 
        message: 'Invalid credentials' 
      });
    }
    
    const user = result.rows[0];
    
    // Compare password
    const isPasswordValid = await bcrypt.compare(password, user.password);
    
    if (!isPasswordValid) {
      console.log('❌ Invalid password');
      return res.status(401).json({ 
        success: false, 
        message: 'Invalid credentials' 
      });
    }
    
    // Generate JWT token
    const token = jwt.sign(
      { 
        id: user.id,
        email: user.email, 
        role: user.role,
        name: `${user.first_name} ${user.last_name}`
      },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '7d' }
    );
    
    console.log(`✅ Login successful: ${user.email}`);
    
    res.json({
      success: true,
      message: "Login successful!",
      token: token,
      user: {
        id: user.id,
        firstName: user.first_name,
        lastName: user.last_name,
        email: user.email,
        phone: user.phone,
        role: user.role
      }
    });
    
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ 
      success: false, 
      message: "Server error: " + error.message 
    });
  }
});

// Register user with database storage
router.post('/register', async (req, res) => {
  const { firstName, lastName, email, phone, password, role } = req.body;
  
  console.log('=================================');
  console.log('Registration request:', { firstName, lastName, email, phone, role });
  
  
  // Check if email was verified
  const isVerified = verifiedEmails.get(email.toLowerCase());
  
  if (!isVerified || !isVerified.verified) {
    return res.status(400).json({ 
      success: false, 
      message: 'Please verify your email with OTP first' 
    });
  }
  
  // Check if verification expired (after 10 minutes)
  if (Date.now() - isVerified.timestamp > 10 * 60 * 1000) {
    verifiedEmails.delete(email.toLowerCase());
    return res.status(400).json({ 
      success: false, 
      message: 'Verification expired. Please request a new OTP.' 
    });
  }
  
  // Validate required fields
  if (!firstName || !lastName || !email || !phone || !password || !role) {
    return res.status(400).json({ 
      success: false, 
      message: 'All fields are required' 
    });
  }
  
  try {
    // Check if user already exists
    const checkUser = await pool.query(
      'SELECT id, email, phone FROM users WHERE email = $1 OR phone = $2',
      [email.toLowerCase(), phone]
    );
    
    if (checkUser.rows.length > 0) {
      const existingUser = checkUser.rows[0];
      if (existingUser.email === email.toLowerCase()) {
        return res.status(400).json({ 
          success: false, 
          message: 'User with this email already exists' 
        });
      }
      if (existingUser.phone === phone) {
        return res.status(400).json({ 
          success: false, 
          message: 'User with this phone number already exists' 
        });
      }
    }
    
    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);
    
    // Insert user into database
    const result = await pool.query(
      `INSERT INTO users (first_name, last_name, email, phone, password, role, email_verified, created_at) 
       VALUES ($1, $2, $3, $4, $5, $6, $7, NOW()) 
       RETURNING id, first_name, last_name, email, phone, role, created_at`,
      [firstName, lastName, email.toLowerCase(), phone, hashedPassword, role, true]
    );
    
    const newUser = result.rows[0];
    
    // Generate JWT token
    const token = jwt.sign(
      { 
        id: newUser.id,
        email: newUser.email, 
        role: newUser.role,
        name: `${newUser.first_name} ${newUser.last_name}`
      },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '7d' }
    );
    
    // Clear verification after successful registration
    verifiedEmails.delete(email.toLowerCase());
    
    console.log(`✅ User saved to database: ${email} (ID: ${newUser.id})`);
    
    res.json({
      success: true,
      message: "Registration successful!",
      token: token,
      user: {
        id: newUser.id,
        firstName: newUser.first_name,
        lastName: newUser.last_name,
        email: newUser.email,
        phone: newUser.phone,
        role: newUser.role,
        createdAt: newUser.created_at
      }
    });
    
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ 
      success: false, 
      message: "Server error: " + error.message 
    });
  }
});

module.exports = router;
// Add these new endpoints at the end of your existing userRoutes.js file

// FORGOT PASSWORD - Send OTP
router.post('/forgot-password', async (req, res) => {
  const { email } = req.body;
  
  console.log('=================================');
  console.log('Forgot password request for:', email);
  
  if (!email) {
    return res.status(400).json({ 
      success: false, 
      message: 'Email is required' 
    });
  }
  
  try {
    // Check if user exists
    const result = await pool.query(
      'SELECT id, email, first_name FROM users WHERE email = $1',
      [email.toLowerCase()]
    );
    
    if (result.rows.length === 0) {
      return res.status(404).json({ 
        success: false, 
        message: 'No account found with this email' 
      });
    }
    
    const user = result.rows[0];
    
    // Send OTP for password reset using existing sendOTP function
    const otpResult = await sendOTP(email);
    
    if (otpResult.success) {
      // Store reset information
      resetTokens.set(email.toLowerCase(), {
        otp: otpResult.debugOtp,
        timestamp: Date.now(),
        userId: user.id
      });
      
      console.log(`✅ Password reset OTP sent to: ${email}`);
      
      res.json({ 
        success: true, 
        message: 'OTP sent to your email. Valid for 5 minutes.',
        debugOtp: otpResult.debugOtp // Remove in production
      });
    } else {
      res.status(500).json({ 
        success: false, 
        message: 'Failed to send OTP. Please try again.' 
      });
    }
  } catch (error) {
    console.error('Forgot password error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Server error. Please try again.' 
    });
  }
});

// VERIFY RESET OTP
router.post('/verify-reset-otp', (req, res) => {
  const { email, otp } = req.body;
  
  console.log('Verifying reset OTP for:', email);
  
  if (!email || !otp) {
    return res.status(400).json({ 
      success: false, 
      message: 'Email and OTP are required' 
    });
  }
  
  const resetRecord = resetTokens.get(email.toLowerCase());
  
  if (!resetRecord) {
    return res.status(400).json({ 
      success: false, 
      message: 'No reset request found. Please request a new OTP.' 
    });
  }
  
  // Check if OTP expired (5 minutes)
  if (Date.now() - resetRecord.timestamp > 5 * 60 * 1000) {
    resetTokens.delete(email.toLowerCase());
    return res.status(400).json({ 
      success: false, 
      message: 'OTP has expired. Please request a new one.' 
    });
  }
  
  // Verify OTP
  if (resetRecord.otp === otp) {
    // Generate a temporary reset token
    const resetToken = jwt.sign(
      { email: email.toLowerCase(), userId: resetRecord.userId },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '10m' }
    );
    
    res.json({ 
      success: true, 
      message: 'OTP verified successfully',
      resetToken: resetToken
    });
  } else {
    res.status(400).json({ 
      success: false, 
      message: 'Invalid OTP. Please try again.' 
    });
  }
});

// RESET PASSWORD
router.post('/reset-password', async (req, res) => {
  const { email, newPassword, resetToken } = req.body;
  
  console.log('Reset password request for:', email);
  
  if (!email || !newPassword || !resetToken) {
    return res.status(400).json({ 
      success: false, 
      message: 'All fields are required' 
    });
  }
  
  if (newPassword.length < 6) {
    return res.status(400).json({ 
      success: false, 
      message: 'Password must be at least 6 characters' 
    });
  }
  
  try {
    // Verify reset token
    const decoded = jwt.verify(resetToken, process.env.JWT_SECRET || 'your-secret-key');
    
    if (decoded.email !== email.toLowerCase()) {
      return res.status(400).json({ 
        success: false, 
        message: 'Invalid reset token' 
      });
    }
    
    // Check if reset request exists and not expired
    const resetRecord = resetTokens.get(email.toLowerCase());
    if (!resetRecord) {
      return res.status(400).json({ 
        success: false, 
        message: 'No reset request found. Please request a new OTP.' 
      });
    }
    
    // Hash new password
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    
    // Update password in database
    await pool.query(
      'UPDATE users SET password = $1 WHERE email = $2',
      [hashedPassword, email.toLowerCase()]
    );
    
    // Clear reset token
    resetTokens.delete(email.toLowerCase());
    
    console.log(`✅ Password reset successful for: ${email}`);
    
    res.json({ 
      success: true, 
      message: 'Password reset successful! You can now login with your new password.' 
    });
    
  } catch (error) {
    console.error('Reset password error:', error);
    res.status(400).json({ 
      success: false, 
      message: 'Invalid or expired reset token. Please request a new OTP.' 
    });
  }
});