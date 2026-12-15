import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Mail,
  User,
  Phone,
  Lock,
  ArrowRight,
  Eye,
  EyeOff,
  Stethoscope,
  AlertCircle,
  CheckCircle,
} from 'lucide-react';
import logo from '../assets/logo.png';

const RegisterPage = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showOtp, setShowOtp] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    role: '',
    otp: '',
  });
  const [errors, setErrors] = useState({});
  const [otpSent, setOtpSent] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);
  const [timer, setTimer] = useState(0);
  const [showAlert, setShowAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [alertType, setAlertType] = useState('error');
  const [isLoading, setIsLoading] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);
  
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, []);

  const showUserAlert = (message, type = 'error') => {
    setAlertMessage(message);
    setAlertType(type);
    setShowAlert(true);
    setTimeout(() => setShowAlert(false), 3000);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const handleRoleSelect = (role) => {
    setFormData(prev => ({
      ...prev,
      role,
    }));
    if (errors.role) {
      setErrors(prev => ({
        ...prev,
        role: '',
      }));
    }
  };

  const validateEmail = (email) => {
    if (!email) {
      return { valid: false, error: 'Email is required' };
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      return { valid: false, error: 'Email is invalid' };
    }
    return { valid: true, error: '' };
  };

  const handleSendOtp = async () => {
    const emailValidation = validateEmail(formData.email);
    
    if (!emailValidation.valid) {
      setErrors(prev => ({ ...prev, email: emailValidation.error }));
      showUserAlert(emailValidation.error, 'error');
      return;
    }

    setIsLoading(true);
    
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/otp/send-otp`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email: formData.email.toLowerCase() }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        if (timerRef.current) {
          clearInterval(timerRef.current);
        }

        setOtpSent(true);
        setShowOtp(true);
        setOtpVerified(false);
        setTimer(60);
        setFormData(prev => ({ ...prev, otp: '' }));
        
        timerRef.current = setInterval(() => {
          setTimer(prev => {
            if (prev <= 1) {
              clearInterval(timerRef.current);
              timerRef.current = null;
              return 0;
            }
            return prev - 1;
          });
        }, 1000);
        
        showUserAlert(`OTP sent to ${formData.email}`, 'success');
      } else {
        if (data.remainingTime) {
          setTimer(data.remainingTime);
          showUserAlert(data.message, 'error');
        } else {
          showUserAlert(data.message || 'Failed to send OTP', 'error');
        }
      }
    } catch (error) {
      console.error('Send OTP error:', error);
      showUserAlert('Failed to send OTP. Please try again.', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyOtp = async () => {
  if (!formData.otp) {
    setErrors(prev => ({ ...prev, otp: 'OTP is required' }));
    showUserAlert('Please enter the OTP sent to your email', 'error');
    return;
  }
  
  if (formData.otp.length !== 6) {
    setErrors(prev => ({ ...prev, otp: 'OTP must be 6 digits' }));
    showUserAlert('OTP must be 6 digits', 'error');
    return;
  }

  setIsLoading(true);

  try {
    // Step 1: Verify OTP
    const response = await fetch(`${import.meta.env.VITE_API_URL}/api/otp/verify-otp`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ 
        email: formData.email.toLowerCase(), 
        otp: formData.otp 
      }),
    });

    const data = await response.json();

    if (response.ok && data.valid) {
      // Step 2: Mark email as verified in backend
      const verifyEmailResponse = await fetch(`${import.meta.env.VITE_API_URL}/api/users/verify-email`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ 
          email: formData.email.toLowerCase()
        }),
      });
      
      const verifyEmailData = await verifyEmailResponse.json();
      console.log('Email marked as verified:', verifyEmailData);
      
      setOtpVerified(true);
      setErrors(prev => ({ ...prev, otp: '' }));
      showUserAlert('Email verified successfully!', 'success');
      
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    } else {
      setErrors(prev => ({ ...prev, otp: data.message }));
      showUserAlert(data.message, 'error');
    }
  } catch (error) {
    console.error('Verify OTP error:', error);
    showUserAlert('Failed to verify OTP. Please try again.', 'error');
  } finally {
    setIsLoading(false);
  }
};

  const handleRequestNewOtp = async () => {
    if (timer > 0) {
      showUserAlert(`Please wait ${timer} seconds before requesting a new OTP`, 'error');
      return;
    }
    
    setOtpSent(false);
    setShowOtp(false);
    setOtpVerified(false);
    setFormData(prev => ({ ...prev, otp: '' }));
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    await handleSendOtp();
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
    
    const emailValidation = validateEmail(formData.email);
    if (!emailValidation.valid) {
      newErrors.email = emailValidation.error;
    }
    
    if (!formData.phone) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\+?[\d\s-]{10,}$/.test(formData.phone)) {
      newErrors.phone = 'Invalid phone number';
    }
    
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    
    if (!formData.role) newErrors.role = 'Please select a role';
    if (!otpVerified) newErrors.otp = 'Please verify your email with OTP';
    if (!termsAccepted) newErrors.terms = 'You must accept the Terms of Service';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      const missingFields = [];
      if (!formData.firstName.trim()) missingFields.push('First Name');
      if (!formData.lastName.trim()) missingFields.push('Last Name');
      if (!formData.email) missingFields.push('Email');
      if (!formData.phone) missingFields.push('Phone Number');
      if (!formData.password) missingFields.push('Password');
      if (formData.password !== formData.confirmPassword) missingFields.push('Password confirmation');
      if (!formData.role) missingFields.push('Role selection');
      if (!otpVerified) missingFields.push('Email verification (OTP)');
      if (!termsAccepted) missingFields.push('Terms acceptance');
      
      if (missingFields.length > 0) {
        showUserAlert(`Please complete: ${missingFields.join(', ')}`, 'error');
      }
      return;
    }

    setIsLoading(true);
    
    try {
      // FIXED: Removed OTP from registration body
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/users/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          firstName: formData.firstName.trim(),
          lastName: formData.lastName.trim(),
          email: formData.email.toLowerCase(),
          phone: formData.phone,
          password: formData.password,
          role: formData.role,
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        showUserAlert("Registration successful! Redirecting...", "success");
        
        if (data.token) {
          localStorage.setItem('token', data.token);
          localStorage.setItem('user', JSON.stringify(data.user));
        }
        
        setTimeout(() => {
          if (formData.role === "patient") {
            navigate("/patient-dashboard");
          } else if (formData.role === "doctor") {
            navigate("/doctor-dashboard");
          }
        }, 1500);
      } else {
        showUserAlert(data.message || "Registration failed", "error");
      }
    } catch (error) {
      console.error('Registration error:', error);
      showUserAlert("Server error. Please try again later.", "error");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-white to-purple-50 flex items-center justify-center p-4">
      {showAlert && (
        <div className={`fixed top-5 left-1/2 transform -translate-x-1/2 z-50 px-6 py-3 rounded-xl shadow-2xl flex items-center gap-3 animate-slideDown ${
          alertType === 'success'
            ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white' 
            : 'bg-gradient-to-r from-red-500 to-pink-600 text-white'
        }`}>
          {alertType === 'success' ? (
            <CheckCircle size={20} className="text-white" />
          ) : (
            <AlertCircle size={20} className="text-white" />
          )}
          <span className="font-medium">{alertMessage}</span>
        </div>
      )}

      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-violet-300 rounded-full blur-3xl opacity-40 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-300 rounded-full blur-3xl opacity-40 animate-pulse"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-pink-200 rounded-full blur-3xl opacity-20"></div>
      </div>

      <div className="relative w-full max-w-md">
        <div className="text-center mb-6">
          <Link to="/" className="inline-flex items-center gap-2 group">
            <div className="relative">
              <img src={logo} className="h-10 w-auto relative z-10" alt="Hospitally" />
              <div className="absolute inset-0 bg-violet-400 rounded-full blur-xl opacity-0 group-hover:opacity-40 transition-opacity duration-300"></div>
            </div>
            <span className="font-bold text-2xl bg-gradient-to-r from-violet-600 via-violet-700 to-purple-700 bg-clip-text text-transparent drop-shadow-lg">
              Hospitally
            </span>
          </Link>
          <p className="text-gray-600 mt-2 font-medium">Join us and start your healthcare journey</p>
        </div>

        <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-[0_20px_60px_rgba(108,77,255,0.25)] hover:shadow-[0_25px_70px_rgba(108,77,255,0.3)] transition-shadow duration-300 px-6 py-6 border border-violet-100">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  First Name
                </label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  placeholder="John"
                  className={`w-full px-3 py-2.5 rounded-xl border ${
                    errors.firstName ? 'border-red-300 focus:ring-red-200' : 'border-violet-200 focus:ring-violet-200'
                  } focus:outline-none focus:ring-2 bg-white hover:bg-violet-50/30 focus:bg-white transition-all duration-200 shadow-sm hover:shadow-md`}
                />
                {errors.firstName && (
                  <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                    <AlertCircle size={12} />
                    {errors.firstName}
                  </p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Last Name
                </label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  placeholder="Doe"
                  className={`w-full px-3 py-2.5 rounded-xl border ${
                    errors.lastName ? 'border-red-300 focus:ring-red-200' : 'border-violet-200 focus:ring-violet-200'
                  } focus:outline-none focus:ring-2 bg-white hover:bg-violet-50/30 focus:bg-white transition-all duration-200 shadow-sm hover:shadow-md`}
                />
                {errors.lastName && (
                  <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                    <AlertCircle size={12} />
                    {errors.lastName}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Email Address
              </label>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-violet-400" size={18} />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    className={`w-full pl-9 pr-3 py-2.5 rounded-xl border ${
                      errors.email ? 'border-red-300 focus:ring-red-200' : 'border-violet-200 focus:ring-violet-200'
                    } focus:outline-none focus:ring-2 bg-white hover:bg-violet-50/30 focus:bg-white transition-all duration-200 shadow-sm hover:shadow-md ${
                      otpVerified ? 'bg-green-50 border-green-200' : ''
                    }`}
                    disabled={otpVerified}
                  />
                </div>
                {!otpVerified ? (
                  <button
                    type="button"
                    onClick={handleSendOtp}
                    disabled={otpSent && timer > 0}
                    className="px-4 py-2.5 bg-gradient-to-r from-violet-600 to-purple-600 text-white rounded-xl font-medium hover:from-violet-700 hover:to-purple-700 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap shadow-md hover:shadow-xl relative overflow-hidden group"
                  >
                    <span className="relative z-10">{otpSent && timer > 0 ? `Resend (${timer}s)` : 'Send OTP'}</span>
                    <div className="absolute inset-0 bg-gradient-to-r from-violet-700 to-purple-700 opacity-0 group-hover:opacity-100 transition-opacity duration-200"></div>
                  </button>
                ) : (
                  <div className="px-4 py-2.5 bg-gradient-to-r from-green-100 to-emerald-100 text-green-600 rounded-xl flex items-center gap-2 shadow-inner border border-green-200">
                    <CheckCircle size={18} className="text-green-500" />
                    <span className="text-sm font-medium">Verified</span>
                  </div>
                )}
              </div>
              {errors.email && (
                <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                  <AlertCircle size={12} />
                  {errors.email}
                </p>
              )}
            </div>

            {showOtp && !otpVerified && (
              <div className="animate-fadeIn bg-gradient-to-r from-violet-50 to-purple-50 p-4 rounded-xl border border-violet-200 shadow-inner">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Enter OTP
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    name="otp"
                    value={formData.otp}
                    onChange={handleChange}
                    placeholder="Enter 6-digit OTP"
                    maxLength="6"
                    className={`flex-1 px-3 py-2.5 rounded-xl border ${
                      errors.otp ? 'border-red-300 focus:ring-red-200' : 'border-violet-200 focus:ring-violet-200'
                    } focus:outline-none focus:ring-2 bg-white hover:bg-violet-50/30 focus:bg-white transition-all duration-200 shadow-sm`}
                  />
                  <button
                    type="button"
                    onClick={handleVerifyOtp}
                    className="px-4 py-2.5 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl font-medium hover:from-green-700 hover:to-emerald-700 transition-all duration-200 shadow-md hover:shadow-xl"
                  >
                    Verify
                  </button>
                </div>
                {errors.otp && (
                  <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                    <AlertCircle size={12} />
                    {errors.otp}
                  </p>
                )}
                <div className="mt-3 flex items-center justify-between">
                  <p className="text-xs text-gray-600">
                    OTP valid for 5 minutes
                  </p>
                  <button
                    type="button"
                    onClick={handleRequestNewOtp}
                    disabled={timer > 0}
                    className={`text-xs font-medium ${
                      timer > 0 
                        ? 'text-gray-400 cursor-not-allowed' 
                        : 'text-violet-600 hover:text-violet-700 hover:underline'
                    }`}
                  >
                    {timer > 0 ? `Wait ${timer}s` : 'Request New OTP'}
                  </button>
                </div>
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Phone Number
              </label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-violet-400" size={18} />
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter your phone number"
                  className={`w-full pl-9 pr-3 py-2.5 rounded-xl border ${
                    errors.phone ? 'border-red-300 focus:ring-red-200' : 'border-violet-200 focus:ring-violet-200'
                  } focus:outline-none focus:ring-2 bg-white hover:bg-violet-50/30 focus:bg-white transition-all duration-200 shadow-sm hover:shadow-md`}
                />
              </div>
              {errors.phone && (
                <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                  <AlertCircle size={12} />
                  {errors.phone}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-violet-400" size={18} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Create a password"
                  className={`w-full pl-9 pr-10 py-2.5 rounded-xl border ${
                    errors.password ? 'border-red-300 focus:ring-red-200' : 'border-violet-200 focus:ring-violet-200'
                  } focus:outline-none focus:ring-2 bg-white hover:bg-violet-50/30 focus:bg-white transition-all duration-200 shadow-sm hover:shadow-md`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-violet-400 hover:text-violet-600 transition-colors"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors.password && (
                <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                  <AlertCircle size={12} />
                  {errors.password}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Confirm Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-violet-400" size={18} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirm your password"
                  className={`w-full pl-9 pr-3 py-2.5 rounded-xl border ${
                    errors.confirmPassword ? 'border-red-300 focus:ring-red-200' : 'border-violet-200 focus:ring-violet-200'
                  } focus:outline-none focus:ring-2 bg-white hover:bg-violet-50/30 focus:bg-white transition-all duration-200 shadow-sm hover:shadow-md`}
                />
              </div>
              {errors.confirmPassword && (
                <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                  <AlertCircle size={12} />
                  {errors.confirmPassword}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Select your role
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => handleRoleSelect('patient')}
                  className={`flex flex-col items-center p-3 rounded-xl border-2 transition-all duration-200 ${
                    formData.role === 'patient'
                      ? 'border-violet-600 bg-gradient-to-b from-violet-50 to-purple-50 text-violet-700 shadow-lg shadow-violet-200'
                      : 'border-violet-200 hover:border-violet-400 hover:bg-gradient-to-b hover:from-violet-50 hover:to-white text-gray-600 shadow-sm hover:shadow-md'
                  }`}
                >
                  <User size={24} className={formData.role === 'patient' ? 'text-violet-600' : 'text-violet-400'} />
                  <span className="text-xs font-medium mt-1">Patient</span>
                </button>
                
                <button
                  type="button"
                  onClick={() => handleRoleSelect('doctor')}
                  className={`flex flex-col items-center p-3 rounded-xl border-2 transition-all duration-200 ${
                    formData.role === 'doctor'
                      ? 'border-violet-600 bg-gradient-to-b from-violet-50 to-purple-50 text-violet-700 shadow-lg shadow-violet-200'
                      : 'border-violet-200 hover:border-violet-400 hover:bg-gradient-to-b hover:from-violet-50 hover:to-white text-gray-600 shadow-sm hover:shadow-md'
                  }`}
                >
                  <Stethoscope size={24} className={formData.role === 'doctor' ? 'text-violet-600' : 'text-violet-400'} />
                  <span className="text-xs font-medium mt-1">Doctor</span>
                </button>
              </div>
              {errors.role && (
                <p className="text-red-500 text-xs mt-2 flex items-center gap-1">
                  <AlertCircle size={12} />
                  {errors.role}
                </p>
              )}
            </div>

            <div className="flex items-start gap-2">
              <input 
                type="checkbox" 
                id="terms"
                checked={termsAccepted}
                onChange={(e) => setTermsAccepted(e.target.checked)}
                className="mt-1 rounded border-violet-300 text-violet-600 focus:ring-violet-200 shadow-sm"
              />
              <label htmlFor="terms" className="text-xs text-gray-600">
                I agree to the{' '}
                <a href="#" className="text-violet-600 hover:text-violet-700 hover:underline font-medium">Terms of Service</a>
                {' '}and{' '}
                <a href="#" className="text-violet-600 hover:text-violet-700 hover:underline font-medium">Privacy Policy</a>
              </label>
            </div>
            {errors.terms && (
              <p className="text-red-500 text-xs flex items-center gap-1">
                <AlertCircle size={12} />
                {errors.terms}
              </p>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-violet-600 via-purple-600 to-violet-700 text-white py-3 rounded-xl font-semibold hover:from-violet-700 hover:via-purple-700 hover:to-violet-800 transition-all duration-200 shadow-lg hover:shadow-2xl flex items-center justify-center gap-2 group relative overflow-hidden disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span className="relative z-10">
                {isLoading ? 'Creating Account...' : 'Create Account'}
              </span>
              {!isLoading && <ArrowRight size={18} className="relative z-10 group-hover:translate-x-1 transition-transform" />}
              <div className="absolute inset-0 bg-gradient-to-r from-violet-800 via-purple-800 to-violet-900 opacity-0 group-hover:opacity-100 transition-opacity duration-200"></div>
            </button>
          </form>

          <p className="text-center text-gray-600 text-sm mt-4">
            Already have an account?{' '}
            <Link to="/login" className="text-violet-600 font-semibold hover:text-violet-700 hover:underline transition-colors">
              Sign in
            </Link>
          </p>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideDown {
          from { opacity: 0; transform: translate(-50%, -20px); }
          to { opacity: 1; transform: translate(-50%, 0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
        .animate-slideDown {
          animation: slideDown 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};

export default RegisterPage;