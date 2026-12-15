// Secure admin credentials (store in environment variables for production)
// This file should be in .gitignore

const adminCredentials = {
  // You can store multiple admins
  admins: [
    {
      id: 1,
      email: "admin@hospital.com",
      password: "Admin@123", // In production, use hashed password
      role: "super_admin",
      name: "System Administrator"
    },
    {
      id: 2,
      email: "manager@hospital.com", 
      password: "Manager@456",
      role: "admin",
      name: "Hospital Manager"
    }
  ]
};

// For better security, you can hash the password
const bcrypt = require("bcrypt");

// Hash passwords (run this once to generate hashes)
const generateHashedPasswords = async () => {
  const hashedAdmins = [];
  for (const admin of adminCredentials.admins) {
    const hashedPassword = await bcrypt.hash(admin.password, 10);
    hashedAdmins.push({
      ...admin,
      password: hashedPassword
    });
  }
  return hashedAdmins;
};

module.exports = { adminCredentials, generateHashedPasswords };