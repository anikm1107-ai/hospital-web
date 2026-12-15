// src/pages/LoginPage.jsx
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Mail,
  Lock,
  Phone,
  ArrowRight,
  Eye,
  EyeOff,
  AlertCircle,
  CheckCircle,
} from 'lucide-react';
import logo from '../assets/logo.png';

const LoginPage = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [loginMethod, setLoginMethod] = useState('email');
  const [formData, setFormData] = useState({
    email: '',
    phone: '',
    password: '',
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [showAlert, setShowAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [alertType, setAlertType] = useState('error');
  const [rememberMe, setRememberMe] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: '',
      });
    }
    if (errors.general) {
      setErrors({
        ...errors,
        general: '',
      });
    }
  };

  const showUserAlert = (message, type = 'error') => {
    setAlertMessage(message);
    setAlertType(type);
    setShowAlert(true);
    setTimeout(() => setShowAlert(false), 4000);
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (loginMethod === 'email') {
      if (!formData.email) {
        newErrors.email = 'Email is required';
      } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
        newErrors.email = 'Email is invalid';
      }
    } else {
      if (!formData.phone) {
        newErrors.phone = 'Phone number is required';
      } else if (!/^\+?[\d\s-]{10,}$/.test(formData.phone)) {
        newErrors.phone = 'Invalid phone number';
      }
    }
    
    if (!formData.password) {
      newErrors.password = 'Password is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      showUserAlert('Please fill in all required fields correctly', 'error');
      return;
    }

    setIsLoading(true);
    
    try {
      const loginData = {
        password: formData.password,
      };
      
      if (loginMethod === 'email') {
        loginData.email = formData.email.toLowerCase();
      } else {
        loginData.phone = formData.phone;
      }

      const res = await fetch(`${import.meta.env.VITE_API_URL}/api/users/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(loginData),
      });

      const data = await res.json();

      if (res.ok) {
        // Check if user exists
        if (!data.user) {
          if (loginMethod === 'email') {
            setErrors({ email: 'No account found with this email' });
          } else {
            setErrors({ phone: 'No account found with this phone number' });
          }
          showUserAlert('No account found. Please register first.', 'error');
          setIsLoading(false);
          return;
        }

        // Check if email is verified (for email login)
        if (loginMethod === 'email' && data.user.emailVerified === false) {
          showUserAlert('Please verify your email before logging in. Check your inbox for OTP.', 'error');
          setIsLoading(false);
          return;
        }

        // Store token and user data
        if (rememberMe) {
          localStorage.setItem('token', data.token);
          localStorage.setItem('user', JSON.stringify(data.user));
        } else {
          sessionStorage.setItem('token', data.token);
          sessionStorage.setItem('user', JSON.stringify(data.user));
        }

        showUserAlert('Login successful! Redirecting...', 'success');

        // Navigate based on role
        setTimeout(() => {
          if (data.user.role === 'patient') {
            navigate('/patient-dashboard');
          } else if (data.user.role === 'doctor') {
            navigate('/doctor-dashboard');
          } else if (data.user.role === 'admin') {
            navigate('/admin-dashboard');
          } else {
            navigate('/');
          }
        }, 1500);

      } else {
        // Handle different error cases from backend
        if (data.error === 'USER_NOT_FOUND') {
          if (loginMethod === 'email') {
            setErrors({ email: 'No account found with this email' });
          } else {
            setErrors({ phone: 'No account found with this phone number' });
          }
          showUserAlert(data.message || 'No account found. Please register first.', 'error');
        } else if (data.error === 'INVALID_PASSWORD') {
          setErrors({ password: 'Incorrect password' });
          showUserAlert('Incorrect password. Please try again.', 'error');
        } else if (data.error === 'EMAIL_NOT_VERIFIED') {
          showUserAlert('Please verify your email before logging in.', 'error');
        } else if (data.error === 'ACCOUNT_DISABLED') {
          showUserAlert('Your account has been disabled. Please contact support.', 'error');
        } else {
          setErrors({ general: data.message || 'Login failed' });
          showUserAlert(data.message || 'Login failed. Please try again.', 'error');
        }
      }
    } catch (err) {
      console.error('Login error:', err);
      showUserAlert('Network error. Please check your connection and try again.', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-white to-purple-50 flex items-center justify-center p-4">
      {/* Custom Alert */}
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

      {/* Background decorative elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-violet-300 rounded-full blur-3xl opacity-40 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-300 rounded-full blur-3xl opacity-40 animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-pink-200 rounded-full blur-3xl opacity-20"></div>
      </div>

      <div className="relative w-full max-w-md">
        {/* Logo and Brand */}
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
          <h2 className="text-xl font-bold text-gray-800 mt-2">Welcome Back</h2>
        </div>

        {/* Login Form */}
        <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-[0_30px_60px_rgba(108,77,255,0.25)] hover:shadow-[0_35px_70px_rgba(108,77,255,0.3)] transition-shadow duration-300 px-6 py-6 border border-violet-100">
          
          {/* Login Method Toggle */}
          <div className="flex gap-2 mb-6 p-1 bg-gradient-to-r from-violet-100 to-purple-100 rounded-xl shadow-inner">
            <button
              type="button"
              onClick={() => {
                setLoginMethod('email');
                setErrors({});
              }}
              className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                loginMethod === 'email'
                  ? 'bg-gradient-to-r from-white to-violet-50 text-violet-700 shadow-md border border-violet-200'
                  : 'text-gray-600 hover:text-gray-800 hover:bg-white/50'
              }`}
            >
              <span className="flex items-center justify-center gap-2">
                <Mail size={16} />
                Email
              </span>
            </button>
            <button
              type="button"
              onClick={() => {
                setLoginMethod('phone');
                setErrors({});
              }}
              className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                loginMethod === 'phone'
                  ? 'bg-gradient-to-r from-white to-violet-50 text-violet-700 shadow-md border border-violet-200'
                  : 'text-gray-600 hover:text-gray-800 hover:bg-white/50'
              }`}
            >
              <span className="flex items-center justify-center gap-2">
                <Phone size={16} />
                Phone
              </span>
            </button>
          </div>

          {/* General Error */}
          {errors.general && (
            <div className="mb-4 bg-red-50 border border-red-200 rounded-lg p-3 flex items-center gap-2">
              <AlertCircle size={18} className="text-red-500" />
              <span className="text-sm text-red-700">{errors.general}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email/Phone Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {loginMethod === 'email' ? 'Email Address' : 'Phone Number'}
              </label>
              <div className="relative">
                {loginMethod === 'email' ? (
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-violet-400" size={18} />
                ) : (
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-violet-400" size={18} />
                )}
                <input
                  type={loginMethod === 'email' ? 'email' : 'tel'}
                  name={loginMethod === 'email' ? 'email' : 'phone'}
                  value={loginMethod === 'email' ? formData.email : formData.phone}
                  onChange={handleChange}
                  placeholder={loginMethod === 'email' ? 'Enter your email' : 'Enter your phone number'}
                  className={`w-full pl-10 pr-4 py-3 rounded-xl border ${
                    (loginMethod === 'email' && errors.email) || (loginMethod === 'phone' && errors.phone)
                      ? 'border-red-300 focus:ring-red-200' 
                      : 'border-violet-200 focus:ring-violet-200'
                  } focus:outline-none focus:ring-2 bg-white hover:bg-violet-50/30 focus:bg-white transition-all duration-200 shadow-sm hover:shadow-md`}
                />
              </div>
              {(loginMethod === 'email' && errors.email) && (
                <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                  <AlertCircle size={12} />
                  {errors.email}
                </p>
              )}
              {(loginMethod === 'phone' && errors.phone) && (
                <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
                  <AlertCircle size={12} />
                  {errors.phone}
                </p>
              )}
            </div>

            {/* Password Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-violet-400" size={18} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  className={`w-full pl-10 pr-12 py-3 rounded-xl border ${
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

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer group">
                <input 
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="rounded border-violet-300 text-violet-600 focus:ring-violet-200 shadow-sm transition-all duration-200 group-hover:border-violet-500" 
                />
                <span className="text-sm text-gray-600 group-hover:text-gray-800 transition-colors">Remember me</span>
              </label>
              <Link 
                to="/forgot-password"
                className="text-sm text-violet-600 hover:text-violet-700 font-medium transition-all hover:underline hover:underline-offset-2"
              >
                Forgot Password?
              </Link>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-violet-600 via-purple-600 to-violet-700 text-white py-3 rounded-xl font-semibold hover:from-violet-700 hover:via-purple-700 hover:to-violet-800 transition-all duration-200 shadow-lg hover:shadow-2xl flex items-center justify-center gap-2 group relative overflow-hidden disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span className="relative z-10">
                {isLoading ? 'Signing In...' : 'Sign In'}
              </span>
              {!isLoading && <ArrowRight size={18} className="relative z-10 group-hover:translate-x-1 transition-transform" />}
              <div className="absolute inset-0 bg-gradient-to-r from-violet-800 via-purple-800 to-violet-900 opacity-0 group-hover:opacity-100 transition-opacity duration-200"></div>
            </button>
          </form>

          {/* Register Link */}
          <p className="text-center text-gray-600 text-sm mt-6">
            Don't have an account?{' '}
            <Link to="/register" className="text-violet-600 font-semibold hover:text-violet-700 hover:underline transition-colors">
              Register now
            </Link>
          </p>
        </div>
      </div>

      {/* Animation styles */}
      <style jsx>{`
        @keyframes slideDown {
          from { opacity: 0; transform: translate(-50%, -20px); }
          to { opacity: 1; transform: translate(-50%, 0); }
        }
        .animate-slideDown {
          animation: slideDown 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};
<Link to="/forgot-password" className="text-sm text-violet-600 hover:text-violet-700 font-medium transition-all hover:underline">
  Forgot Password?
</Link>
export default LoginPage;