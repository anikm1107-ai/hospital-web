import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  User, Calendar, Activity, Settings, LogOut, 
  X, ChevronRight, Bell, MessageCircle, FileText,
  Pill, Heart, Clock, MapPin, Phone, Mail,
  Download, Eye, CheckCircle, AlertCircle,
  Stethoscope, Microscope, Droplets, Brain,
  TrendingUp, Users, Award, Shield
} from 'lucide-react';
import logo from '../../assets/logo.png';

// Import service images
import doctorImg from '../../assets/service1.jpg';
import diagnosticsImg from '../../assets/service2.jpg';
import pharmacyImg from '../../assets/service3.jpg';
import emergencyImg from '../../assets/service4.jpg';

const PatientDashboard = () => {
  const [showServiceModal, setShowServiceModal] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const navigate = useNavigate();

  // Mock data for dashboard
  const upcomingAppointments = [
    {
      id: 1,
      doctor: 'Dr. Sarah Mehta',
      specialty: 'Cardiologist',
      date: 'Apr 25, 2024',
      time: '10:30 AM',
      status: 'confirmed',
      image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80',
      type: 'appointment'
    },
    {
      id: 2,
      doctor: 'Dr. Raj Kumar',
      specialty: 'Cardiologist',
      date: 'Apr 28, 2024',
      time: '3:00 PM',
      status: 'pending',
      image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80',
      type: 'appointment'
    }
  ];

  const recentTests = [
    {
      id: 1,
      name: 'Blood Test',
      date: 'Apr 20, 2024',
      status: 'completed',
      reportAvailable: true,
      icon: Droplets,
      color: 'from-red-500 to-red-600'
    },
    {
      id: 2,
      name: 'MRI Scan',
      date: 'Apr 18, 2024',
      status: 'completed',
      reportAvailable: true,
      icon: Activity,
      color: 'from-blue-500 to-blue-600'
    },
    {
      id: 3,
      name: 'COVID-19 Test',
      date: 'Apr 15, 2024',
      status: 'completed',
      reportAvailable: true,
      icon: Microscope,
      color: 'from-purple-500 to-purple-600'
    }
  ];

  const prescriptions = [
    {
      id: 1,
      medicine: 'Amoxicillin 250mg',
      prescribedBy: 'Dr. Sarah Mehta',
      date: 'Apr 20, 2024',
      dosage: '1 tablet twice daily',
      refills: 2,
      icon: Pill,
      color: 'from-blue-500 to-blue-600'
    },
    {
      id: 2,
      medicine: 'Paracetamol 500mg',
      prescribedBy: 'Dr. Raj Kumar',
      date: 'Apr 15, 2024',
      dosage: 'As needed for fever',
      refills: 5,
      icon: Pill,
      color: 'from-green-500 to-green-600'
    }
  ];

  const doctorMessages = [
    {
      id: 1,
      doctor: 'Dr. Sarah Mehta',
      message: 'Your blood test reports are ready. Everything looks normal.',
      time: '2 hours ago',
      read: false,
      image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80',
      type: 'message'
    },
    {
      id: 2,
      doctor: 'Dr. Raj Kumar',
      message: 'Please schedule a follow-up appointment next week.',
      time: '1 day ago',
      read: true,
      image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80',
      type: 'message'
    },
    {
      id: 3,
      doctor: 'City Diagnostics',
      message: 'Your MRI scan report has been uploaded.',
      time: '3 days ago',
      read: true,
      image: 'https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80',
      type: 'report'
    }
  ];

  const notifications = [
    {
      id: 1,
      title: 'Appointment Reminder',
      message: 'You have an appointment with Dr. Sarah Mehta tomorrow at 10:30 AM',
      time: '1 hour ago',
      type: 'reminder',
      read: false,
      icon: Calendar
    },
    {
      id: 2,
      title: 'Report Available',
      message: 'Your blood test results are ready to view',
      time: '3 hours ago',
      type: 'report',
      read: false,
      icon: FileText
    },
    {
      id: 3,
      title: 'Message from Doctor',
      message: 'Dr. Raj Kumar sent you a message',
      time: '1 day ago',
      type: 'message',
      read: true,
      icon: MessageCircle
    },
    {
      id: 4,
      title: 'Prescription Refill',
      message: 'Your prescription for Amoxicillin is ready for refill',
      time: '2 days ago',
      type: 'prescription',
      read: true,
      icon: Pill
    }
  ];

  const stats = [
    { 
      id: 1, 
      label: 'Appointments', 
      value: '8', 
      change: '+2 this month',
      icon: Calendar,
      color: 'from-violet-500 to-violet-600',
      bgColor: 'bg-violet-50'
    },
    { 
      id: 2, 
      label: 'Tests Done', 
      value: '12', 
      change: '3 new reports',
      icon: Activity,
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50'
    },
    { 
      id: 3, 
      label: 'Prescriptions', 
      value: '5', 
      change: '2 active',
      icon: Pill,
      color: 'from-emerald-500 to-emerald-600',
      bgColor: 'bg-emerald-50'
    },
    { 
      id: 4, 
      label: 'Messages', 
      value: '3', 
      change: '2 unread',
      icon: MessageCircle,
      color: 'from-amber-500 to-amber-600',
      bgColor: 'bg-amber-50'
    }
  ];

  const services = [
    { 
      id: 'doctor', 
      name: 'Doctor', 
      image: doctorImg,
      color: 'border-blue-500',
      bgColor: 'bg-blue-50',
      textColor: 'text-blue-700',
      shadow: 'shadow-blue-200',
      path: '/patient/doctor'
    },
    { 
      id: 'diagnostics', 
      name: 'Diagnostics', 
      image: diagnosticsImg,
      color: 'border-purple-500',
      bgColor: 'bg-purple-50',
      textColor: 'text-purple-700',
      shadow: 'shadow-purple-200',
      path: '/patient/diagnostics'
    },
    { 
      id: 'pharmacy', 
      name: 'Pharmacy', 
      image: pharmacyImg,
      color: 'border-emerald-500',
      bgColor: 'bg-emerald-50',
      textColor: 'text-emerald-700',
      shadow: 'shadow-emerald-200',
      path: '/patient/pharmacy'
    },
    { 
      id: 'emergency', 
      name: 'Emergency', 
      image: emergencyImg,
      color: 'border-rose-500',
      bgColor: 'bg-rose-50',
      textColor: 'text-rose-700',
      shadow: 'shadow-rose-200',
    }
  ];

  const handleServiceClick = (path) => {
    setShowServiceModal(false);
    navigate(path);
  };

  const unreadCount = notifications.filter(n => !n.read).length;
  const unreadMessages = doctorMessages.filter(m => !m.read).length;

  // Custom CSS
  const customStyles = `
    @keyframes fadeIn {
      from { opacity: 0; backdrop-filter: blur(0); }
      to { opacity: 1; backdrop-filter: blur(4px); }
    }
    @keyframes slideIn {
      from { transform: translateY(20px); opacity: 0; }
      to { transform: translateY(0); opacity: 1; }
    }
    @keyframes pulse {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.05); }
    }
    .animate-fadeIn {
      animation: fadeIn 0.3s ease-out;
    }
    .animate-slideIn {
      animation: slideIn 0.3s ease-out;
    }
    .animate-pulse-slow {
      animation: pulse 2s ease-in-out infinite;
    }
    .custom-scrollbar::-webkit-scrollbar {
      width: 4px;
    }
    .custom-scrollbar::-webkit-scrollbar-track {
      background: #f1f1f1;
      border-radius: 10px;
    }
    .custom-scrollbar::-webkit-scrollbar-thumb {
      background: #c4b5fd;
      border-radius: 10px;
    }
  `;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-indigo-50/30">
      <style>{customStyles}</style>
      
      {/* Header with Glass Effect */}
      <nav className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-20 border-b border-white/20">
        <div className="max-w-7xl mx-auto px-6 py-3">
          <div className="flex justify-between items-center">
            <Link to="/" className="flex items-center gap-3 group">
              <div className="relative">
                <div className="absolute inset-0 bg-violet-600 rounded-lg blur-md opacity-50 group-hover:opacity-70 transition"></div>
                <img src={logo} className="h-10 w-auto relative z-10" alt="Hospitally" />
              </div>
              <div>
                <span className="font-bold text-xl bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
                  Patient Portal
                </span>
                <p className="text-xs text-gray-500">Your health, our priority</p>
              </div>
            </Link>
            
            <div className="flex items-center gap-3">
              {/* Notifications */}
              <div className="relative">
                <button
                  onClick={() => setShowNotifications(!showNotifications)}
                  className="relative p-2.5 hover:bg-gray-100 rounded-xl transition group cursor-pointer"
                >
                  <Bell size={22} className="text-gray-600 group-hover:text-violet-600" />
                  {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center animate-pulse-slow">
                      {unreadCount}
                    </span>
                  )}
                </button>

                {/* Notifications Dropdown */}
                {showNotifications && (
                  <div className="absolute right-0 mt-2 w-96 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden z-30 animate-slideIn">
                    <div className="p-4 bg-gradient-to-r from-violet-600 to-indigo-600 text-white">
                      <div className="flex items-center justify-between">
                        <h3 className="font-semibold">Notifications</h3>
                        <span className="text-xs bg-white/20 px-2 py-1 rounded-full">
                          {unreadCount} new
                        </span>
                      </div>
                    </div>
                    <div className="max-h-96 overflow-y-auto custom-scrollbar">
                      {notifications.map(notification => (
                        <div
                          key={notification.id}
                          className={`p-4 border-b hover:bg-gray-50 transition cursor-pointer ${
                            !notification.read ? 'bg-indigo-50/30' : ''
                          }`}
                        >
                          <div className="flex gap-3">
                            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${
                              notification.type === 'reminder' ? 'from-amber-500 to-amber-600' :
                              notification.type === 'report' ? 'from-blue-500 to-blue-600' :
                              notification.type === 'message' ? 'from-purple-500 to-purple-600' :
                              'from-emerald-500 to-emerald-600'
                            } flex items-center justify-center text-white flex-shrink-0`}>
                              <notification.icon size={18} />
                            </div>
                            <div className="flex-1">
                              <p className="text-sm font-medium text-gray-800">{notification.title}</p>
                              <p className="text-xs text-gray-500 mt-1">{notification.message}</p>
                              <p className="text-xs text-gray-400 mt-2">{notification.time}</p>
                            </div>
                            {!notification.read && (
                              <span className="w-2 h-2 bg-violet-600 rounded-full"></span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="p-3 bg-gray-50 text-center">
                      <button className="text-sm text-violet-600 hover:text-violet-700 font-medium cursor-pointer">
                        View All Notifications
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* User Menu */}
              <div className="flex items-center gap-3 bg-gradient-to-r from-violet-50 to-indigo-50 px-4 py-2 rounded-full border border-white/60 shadow-sm">
                <div className="relative">
                  <div className="w-9 h-9 bg-gradient-to-r from-violet-600 to-indigo-600 rounded-full flex items-center justify-center text-white font-semibold">
                    JD
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></div>
                </div>
                <div className="hidden md:block">
                  <p className="text-sm font-medium text-gray-700">John Doe</p>
                  <p className="text-xs text-gray-500">ID: P-12345</p>
                </div>
              </div>

            <button 
  onClick={() => navigate('/login')}
  className="p-2.5 hover:bg-gray-100 rounded-xl transition cursor-pointer"
>
  <LogOut size={20} className="text-gray-600" />
</button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Welcome Banner */}
        <div className="relative mb-8 overflow-hidden rounded-3xl bg-gradient-to-r from-violet-600 via-indigo-600 to-purple-600 p-8 text-white">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-20 -mt-20"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-black/10 rounded-full -ml-20 -mb-20"></div>
          
          <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2 flex items-center gap-2">
                Hello, John Doe! 👋
                <Shield size={24} className="text-yellow-300" />
              </h1>
              <p className="text-white/90 flex items-center gap-2">
                <Calendar size={16} />
                {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
              </p>
            </div>
            
            <div className="mt-4 md:mt-0 flex gap-3">
              <div className="bg-white/20 backdrop-blur-sm rounded-xl px-4 py-2">
                <p className="text-xs opacity-90">Next Appointment</p>
                <p className="font-semibold">Tomorrow, 10:30 AM</p>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-xl px-4 py-2">
                <p className="text-xs opacity-90">Unread Messages</p>
                <p className="font-semibold">{unreadMessages} new</p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.id}
                className="group bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-gray-500 mb-1">{stat.label}</p>
                    <p className="text-3xl font-bold text-gray-800">{stat.value}</p>
                    <p className="text-xs text-green-600 mt-2">{stat.change}</p>
                  </div>
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform`}>
                    <Icon size={24} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Navigation Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2 custom-scrollbar">
          {['overview', 'appointments', 'tests', 'prescriptions', 'messages'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2.5 rounded-xl font-medium text-sm capitalize transition-all cursor-pointer whitespace-nowrap ${
                activeTab === tab
                  ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-lg'
                  : 'bg-white text-gray-600 hover:bg-gray-50 shadow-sm'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Service Button - Centered */}
        <div className="flex justify-center mb-8">
          <button
            onClick={() => setShowServiceModal(true)}
            className="group relative bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-semibold py-4 px-12 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 flex items-center gap-3 text-lg overflow-hidden cursor-pointer"
            style={{
              boxShadow: '0 20px 25px -5px rgba(124, 58, 237, 0.4), 0 10px 10px -5px rgba(124, 58, 237, 0.2)'
            }}
          >
            <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
            <span>Select Medical Service</span>
            <ChevronRight size={22} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Appointments */}
          <div className="lg:col-span-2 space-y-6">
            {/* Upcoming Appointments Card */}
            <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                  <Calendar size={20} className="text-violet-600" />
                  Upcoming Appointments
                </h2>
                <Link to="/patient-dashboard" className="text-sm text-violet-600 hover:text-violet-700 flex items-center gap-1">
                  View all <ChevronRight size={16} />
                </Link>
              </div>
              
              <div className="space-y-4">
                {upcomingAppointments.map((apt) => (
                  <div
                    key={apt.id}
                    className="group flex items-center justify-between p-4 rounded-xl border border-gray-100 hover:border-violet-200 hover:shadow-md transition cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <img
                          src={apt.image}
                          alt={apt.doctor}
                          className="w-14 h-14 rounded-xl object-cover"
                        />
                        <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></div>
                      </div>
                      <div>
                        <p className="font-semibold text-gray-800">{apt.doctor}</p>
                        <p className="text-sm text-gray-500">{apt.specialty}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <Calendar size={12} className="text-gray-400" />
                          <span className="text-xs text-gray-600">{apt.date}</span>
                          <Clock size={12} className="text-gray-400 ml-1" />
                          <span className="text-xs text-gray-600">{apt.time}</span>
                        </div>
                      </div>
                    </div>
                    <div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        apt.status === 'confirmed' 
                          ? 'bg-green-100 text-green-600' 
                          : 'bg-yellow-100 text-yellow-600'
                      }`}>
                        {apt.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Tests & Reports */}
            <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                  <Activity size={20} className="text-violet-600" />
                  Recent Tests & Reports
                </h2>
                <Link to="/patient-dashboard" className="text-sm text-violet-600 hover:text-violet-700 flex items-center gap-1">
                  View all <ChevronRight size={16} />
                </Link>
              </div>
              
              <div className="space-y-3">
                {recentTests.map((test) => {
                  const Icon = test.icon;
                  return (
                    <div
                      key={test.id}
                      className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 transition cursor-pointer"
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${test.color} flex items-center justify-center text-white`}>
                          <Icon size={18} />
                        </div>
                        <div>
                          <p className="font-medium text-gray-800">{test.name}</p>
                          <p className="text-xs text-gray-500">{test.date}</p>
                        </div>
                      </div>
                      {test.reportAvailable && (
                        <button className="p-2 hover:bg-white rounded-lg transition cursor-pointer">
                          <Download size={16} className="text-gray-400 hover:text-violet-600" />
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column - Messages & Prescriptions */}
          <div className="space-y-6">
            {/* Doctor Messages */}
            <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                  <MessageCircle size={20} className="text-violet-600" />
                  Messages
                  {unreadMessages > 0 && (
                    <span className="text-xs bg-red-500 text-white px-2 py-0.5 rounded-full">
                      {unreadMessages} new
                    </span>
                  )}
                </h2>
                <Link to="/patient-dashboard" className="text-sm text-violet-600 hover:text-violet-700 flex items-center gap-1">
                  View all <ChevronRight size={16} />
                </Link>
              </div>
              
              <div className="space-y-4">
                {doctorMessages.slice(0, 3).map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex gap-3 p-3 rounded-xl hover:bg-gray-50 transition cursor-pointer ${
                      !msg.read ? 'bg-indigo-50/30' : ''
                    }`}
                  >
                    <img
                      src={msg.image}
                      alt={msg.doctor}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <p className="font-medium text-sm text-gray-800">{msg.doctor}</p>
                        <p className="text-xs text-gray-400">{msg.time}</p>
                      </div>
                      <p className="text-xs text-gray-600 mt-1 line-clamp-2">{msg.message}</p>
                    </div>
                    {!msg.read && <span className="w-2 h-2 bg-violet-600 rounded-full"></span>}
                  </div>
                ))}
              </div>
            </div>

            {/* Current Prescriptions */}
            <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                  <Pill size={20} className="text-violet-600" />
                  Prescriptions
                </h2>
                <Link to="/patient-dashboard" className="text-sm text-violet-600 hover:text-violet-700 flex items-center gap-1">
                  View all <ChevronRight size={16} />
                </Link>
              </div>
              
              <div className="space-y-3">
                {prescriptions.map((rx) => {
                  const Icon = rx.icon;
                  return (
                    <div
                      key={rx.id}
                      className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition cursor-pointer"
                    >
                      <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${rx.color} flex items-center justify-center text-white`}>
                        <Icon size={18} />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-gray-800">{rx.medicine}</p>
                        <p className="text-xs text-gray-500">{rx.prescribedBy} · {rx.dosage}</p>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-xs text-gray-400">Refills: {rx.refills}</span>
                          <span className="text-xs text-green-600">Active</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>


          </div>
        </div>
      </div>

      {/* SERVICE MODAL */}
      {showServiceModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-fadeIn">
          
          {/* Modal Card */}
          <div className="bg-gradient-to-br from-[#F4F2FF] to-[#E9E6FF] rounded-3xl p-4 w-[440px] shadow-2xl relative border border-white/50"
               style={{
                 boxShadow: '0 30px 50px -15px rgba(79, 70, 229, 0.4), 0 10px 20px -10px rgba(0, 0, 0, 0.2), inset 0 1px 2px rgba(255,255,255,0.8)'
               }}>
            
            {/* Decorative Elements */}
            <div className="absolute -top-2 -right-2 w-24 h-24 bg-violet-300/20 rounded-full blur-2xl"></div>
            <div className="absolute -bottom-2 -left-2 w-24 h-24 bg-indigo-300/20 rounded-full blur-2xl"></div>

            {/* Title */}
            <h2 className="text-center text-2xl font-bold mb-6 bg-gradient-to-r from-indigo-900 to-violet-800 bg-clip-text text-transparent">
              Select Service
            </h2>

            {/* Inner Panel */}
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-[inset_0_2px_4px_rgba(0,0,0,0.02),0_10px_20px_-10px_rgba(79,70,229,0.3)] border border-white">
              
              <div className="grid grid-cols-2 gap-5">
                
                {services.map((service, index) => (
                  <button
                    key={service.id}
                    onClick={() => handleServiceClick(service.path)}
                    className="group relative bg-white rounded-xl p-5 transition-all duration-300 hover:-translate-y-2 hover:scale-105 border border-gray-100 cursor-pointer"
                    style={{
                      boxShadow: '0 4px 10px -2px rgba(0,0,0,0.05), 0 2px 4px -1px rgba(0,0,0,0.02)',
                      transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)'
                    }}
                  >
                    {/* Hover glow */}
                    <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-300"
                      style={{
                        boxShadow: `0 20px 30px -10px ${
                          service.id === 'doctor' ? '#3b82f6' :
                          service.id === 'diagnostics' ? '#8b5cf6' :
                          service.id === 'pharmacy' ? '#10b981' :
                          '#f43f5e'
                        }80, 0 0 0 2px ${
                          service.id === 'doctor' ? '#3b82f6' :
                          service.id === 'diagnostics' ? '#8b5cf6' :
                          service.id === 'pharmacy' ? '#10b981' :
                          '#f43f5e'
                        } inset`,
                      }}
                    />
                    
                    {/* Colored background */}
                    <div className={`absolute inset-0 rounded-xl opacity-0 group-hover:opacity-10 transition-opacity duration-300 ${
                      service.id === 'doctor' ? 'bg-blue-500' :
                      service.id === 'diagnostics' ? 'bg-purple-500' :
                      service.id === 'pharmacy' ? 'bg-emerald-500' :
                      'bg-rose-500'
                    }`} />
                    
                    {/* Image */}
                    <div className="relative">
                      <img
                        src={service.image}
                        alt={service.name}
                        className="w-20 h-20 mx-auto object-contain mb-2 drop-shadow-md group-hover:drop-shadow-xl transition-all duration-300"
                      />
                      
                      {/* Floating glow */}
                      <div className={`absolute -inset-1 rounded-full opacity-0 group-hover:opacity-30 blur-md transition-all duration-300 ${
                        service.id === 'doctor' ? 'bg-blue-400' :
                        service.id === 'diagnostics' ? 'bg-purple-400' :
                        service.id === 'pharmacy' ? 'bg-emerald-400' :
                        'bg-rose-400'
                      }`} />
                    </div>
                    
                    {/* Name */}
                    <p className={`text-sm font-semibold transition-colors duration-300 ${
                      service.id === 'doctor' ? 'group-hover:text-blue-600' :
                      service.id === 'diagnostics' ? 'group-hover:text-purple-600' :
                      service.id === 'pharmacy' ? 'group-hover:text-emerald-600' :
                      'group-hover:text-rose-600'
                    } text-gray-700`}>
                      {service.name}
                    </p>

                    {/* Bottom highlight */}
                    <div className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 rounded-full transition-all duration-300 group-hover:w-12 ${
                      service.id === 'doctor' ? 'bg-blue-500' :
                      service.id === 'diagnostics' ? 'bg-purple-500' :
                      service.id === 'pharmacy' ? 'bg-emerald-500' :
                      'bg-rose-500'
                    }`} />
                  </button>
                ))}
                
              </div>
              
              {/* Footer note */}
              <p className="text-center text-xs text-gray-400 mt-5 italic">
                Choose the care you need
              </p>
            </div>

            {/* Close Button */}
            <button
              onClick={() => setShowServiceModal(false)}
              className="absolute -top-3 -right-3 bg-white shadow-xl rounded-full p-2.5 hover:scale-110 hover:rotate-90 transition-all duration-300 group border border-gray-100 cursor-pointer"
              style={{
                boxShadow: '0 10px 20px -5px rgba(79, 70, 229, 0.3)'
              }}
            >
              <X size={16} className="text-gray-500 group-hover:text-violet-600 transition-colors" />
            </button>

          </div>
        </div>
      )}
    </div>
  );
};

export default PatientDashboard;