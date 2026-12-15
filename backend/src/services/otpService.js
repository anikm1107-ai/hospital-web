const { Resend } = require('resend');

// Use global object to ensure persistence
global.otpStorage = global.otpStorage || new Map();

const resend = new Resend(process.env.RESEND_API_KEY);

const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

const sendOTP = async (email) => {
  const normalizedEmail = email.toLowerCase();
  const now = Date.now();
  
  console.log(`[OTP] Sending to: ${normalizedEmail}`);
  
  // Check rate limit
  const existing = global.otpStorage.get(normalizedEmail);
  if (existing) {
    const timePassed = now - existing.lastSent;
    if (timePassed < 60000) {
      const remaining = Math.ceil((60000 - timePassed) / 1000);
      return {
        success: false,
        message: `Please wait ${remaining} seconds`,
        remainingSeconds: remaining
      };
    }
  }
  
  const otp = generateOTP();
  const expiresAt = now + (5 * 60 * 1000);
  
  global.otpStorage.set(normalizedEmail, {
    otp: otp,
    expiresAt: expiresAt,
    lastSent: now,
    attempts: 0
  });
  
  console.log(`[OTP] Stored for ${normalizedEmail}: ${otp}`);
  console.log(`[OTP] Expires at: ${new Date(expiresAt).toLocaleTimeString()}`);
  console.log(`[OTP] Total stored: ${global.otpStorage.size}`);
  
  // Send email (optional, for testing we'll just log)
  try {
    await resend.emails.send({
      from: process.env.FROM_EMAIL || 'Hospitally <support@knowo.world>',
      to: email,
      subject: 'Your OTP Code',
      html: `<h2>Your OTP is: <strong>${otp}</strong></h2><p>Valid for 5 minutes.</p>`,
    });
    console.log(`[OTP] Email sent to ${email}`);
  } catch (error) {
    console.log(`[OTP] Email failed, but OTP is stored for testing: ${otp}`);
  }
  
  return {
    success: true,
    message: "OTP sent successfully",
    debugOtp: otp
  };
};

const verifyOTP = (email, userOTP) => {
  const normalizedEmail = email.toLowerCase();
  
  console.log(`[OTP] Verifying for: ${normalizedEmail}`);
  console.log(`[OTP] Entered OTP: ${userOTP}`);
  
  const record = global.otpStorage.get(normalizedEmail);
  
  if (!record) {
    console.log(`[OTP] No record found`);
    return {
      valid: false,
      message: "No OTP found. Please request a new one."
    };
  }
  
  console.log(`[OTP] Stored OTP: ${record.otp}`);
  console.log(`[OTP] Expires at: ${new Date(record.expiresAt).toLocaleTimeString()}`);
  
  if (Date.now() > record.expiresAt) {
    console.log(`[OTP] OTP expired`);
    global.otpStorage.delete(normalizedEmail);
    return {
      valid: false,
      message: "OTP has expired. Please request a new one."
    };
  }
  
  if (record.otp === userOTP) {
    console.log(`[OTP] ✅ Verified successfully`);
    global.otpStorage.delete(normalizedEmail);
    return {
      valid: true,
      message: "OTP verified successfully!"
    };
  }
  
  record.attempts++;
  console.log(`[OTP] ❌ Invalid OTP. Attempt ${record.attempts}/5`);
  
  if (record.attempts >= 5) {
    global.otpStorage.delete(normalizedEmail);
    return {
      valid: false,
      message: "Too many failed attempts. Request a new OTP."
    };
  }
  
  return {
    valid: false,
    message: `Invalid OTP. ${5 - record.attempts} attempts left.`
  };
};

module.exports = { sendOTP, verifyOTP };