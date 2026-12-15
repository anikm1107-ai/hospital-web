const express = require("express");
const router = express.Router();
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { adminCredentials } = require("../config/adminConfig");

// Hardcoded admin validation (no database)
const validateAdmin = async (email, password) => {
  // Find admin by email
  const admin = adminCredentials.admins.find(
    admin => admin.email.toLowerCase() === email.toLowerCase()
  );
  
  if (!admin) {
    return null;
  }
  
  // Compare password (plain text or hashed)
  let isValid = false;
  
  // Check if password is hashed (starts with $2b$)
  if (admin.password.startsWith('$2b$')) {
    isValid = await bcrypt.compare(password, admin.password);
  } else {
    // Plain text comparison (for simplicity)
    isValid = admin.password === password;
  }
  
  if (isValid) {
    return admin;
  }
  
  return null;
};

// Admin login route
router.post("/admin-login", async (req, res) => {
  const { email, password } = req.body;
  
  try {
    // Validate credentials
    const admin = await validateAdmin(email, password);
    
    if (!admin) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password"
      });
    }
    
    // Generate JWT token
    const token = jwt.sign(
      { 
        id: admin.id, 
        email: admin.email, 
        role: admin.role,
        name: admin.name,
        isAdmin: true 
      },
      process.env.JWT_SECRET || "admin_secret_key_2024",
      { expiresIn: "8h" }
    );
    
    // Return success response
    res.json({
      success: true,
      message: "Admin login successful",
      token: token,
      admin: {
        id: admin.id,
        email: admin.email,
        name: admin.name,
        role: admin.role
      }
    });
    
  } catch (error) {
    console.error("Admin login error:", error);
    res.status(500).json({
      success: false,
      message: "Server error during admin login"
    });
  }
});

// Verify admin token
router.get("/verify-admin", (req, res) => {
  const token = req.headers["authorization"]?.split(" ")[1];
  
  if (!token) {
    return res.status(401).json({
      success: false,
      message: "No token provided"
    });
  }
  
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "admin_secret_key_2024");
    
    // Check if admin still exists in our hardcoded list
    const adminExists = adminCredentials.admins.some(
      admin => admin.id === decoded.id && admin.email === decoded.email
    );
    
    if (!adminExists) {
      return res.status(401).json({
        success: false,
        message: "Admin account no longer exists"
      });
    }
    
    res.json({
      success: true,
      admin: decoded
    });
  } catch (error) {
    res.status(401).json({
      success: false,
      message: "Invalid or expired token"
    });
  }
});

// Change admin password (optional)
router.post("/change-password", async (req, res) => {
  const { email, oldPassword, newPassword } = req.body;
  
  // Note: In a real scenario, you'd need to update the hardcoded file
  // This is just for demonstration
  res.json({
    message: "Password change feature would require file system update"
  });
});

module.exports = router;