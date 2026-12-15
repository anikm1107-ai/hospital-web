import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  User, Calendar, Activity, Settings, LogOut, 
  X, ChevronRight, Bell, MessageCircle, FileText,
  Pill, Heart, Clock, MapPin, Phone, Mail,
  Download, Eye, CheckCircle, AlertCircle,
  Stethoscope, Search, Filter, Upload, Send,
  Video, MoreVertical, Edit, Trash2, Plus,
  Users, Award, Shield, TrendingUp, Download as DownloadIcon,
  Printer, Image, File, Paperclip, Smile, ThumbsUp
} from 'lucide-react';
import logo from '../../assets/logo.png';

const DoctorDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [searchQuery, setSearchQuery] = useState('');
  const [showNotifications, setShowNotifications] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [showMessageModal, setShowMessageModal] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [messageText, setMessageText] = useState('');
  const [uploadFile, setUploadFile] = useState(null);
  const [filterStatus, setFilterStatus] = useState('all'); // all, today, upcoming, completed

  // Mock data for patients
  const patientsData = [
    {
      id: 1,
      name: 'John Doe',
      age: 45,
      gender: 'Male',
      lastVisit: '2024-04-20',
      nextAppointment: '2024-04-25',
      condition: 'Hypertension',
      status: 'active',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80',
      phone: '+91 9876543210',
      email: 'john.doe@email.com',
      bloodGroup: 'O+',
      unreadMessages: 2,
      recentReports: 3
    },
    {
      id: 2,
      name: 'Sarah Smith',
      age: 32,
      gender: 'Female',
      lastVisit: '2024-04-18',
      nextAppointment: '2024-04-26',
      condition: 'Diabetes Type 2',
      status: 'active',
      image: 'https://images.unsplash.com/photo-1494790108777-766ef2e6a7a3?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80',
      phone: '+91 9876543211',
      email: 'sarah.smith@email.com',
      bloodGroup: 'A+',
      unreadMessages: 0,
      recentReports: 1
    },
    {
      id: 3,
      name: 'Michael Chen',
      age: 28,
      gender: 'Male',
      lastVisit: '2024-04-15',
      nextAppointment: '2024-04-24',
      condition: 'Asthma',
      status: 'active',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80',
      phone: '+91 9876543212',
      email: 'michael.chen@email.com',
      bloodGroup: 'B+',
      unreadMessages: 1,
      recentReports: 0
    },
    {
      id: 4,
      name: 'Emily Johnson',
      age: 52,
      gender: 'Female',
      lastVisit: '2024-04-10',
      nextAppointment: '2024-04-22',
      condition: 'Arthritis',
      status: 'inactive',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80',
      phone: '+91 9876543213',
      email: 'emily.j@email.com',
      bloodGroup: 'AB+',
      unreadMessages: 0,
      recentReports: 2
    },
    {
      id: 5,
      name: 'David Wilson',
      age: 35,
      gender: 'Male',
      lastVisit: '2024-04-22',
      nextAppointment: '2024-04-28',
      condition: 'Migraine',
      status: 'active',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80',
      phone: '+91 9876543214',
      email: 'david.w@email.com',
      bloodGroup: 'O-',
      unreadMessages: 0,
      recentReports: 0
    }
  ];

  // Mock data for appointments
  const appointmentsData = [
    {
      id: 1,
      patientId: 1,
      patientName: 'John Doe',
      time: '09:00 AM',
      date: '2024-04-25',
      type: 'Follow-up',
      status: 'confirmed',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80'
    },
    {
      id: 2,
      patientId: 2,
      patientName: 'Sarah Smith',
      time: '10:30 AM',
      date: '2024-04-25',
      type: 'Consultation',
      status: 'confirmed',
      image: 'https://images.unsplash.com/photo-1494790108777-766ef2e6a7a3?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80'
    },
    {
      id: 3,
      patientId: 3,
      patientName: 'Michael Chen',
      time: '02:00 PM',
      date: '2024-04-25',
      type: 'Check-up',
      status: 'pending',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80'
    },
    {
      id: 4,
      patientId: 4,
      patientName: 'Emily Johnson',
      time: '03:30 PM',
      date: '2024-04-25',
      type: 'Follow-up',
      status: 'cancelled',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80'
    }
  ];

  // Mock data for notifications
  const notifications = [
    {
      id: 1,
      title: 'New Appointment Request',
      message: 'John Doe requested an appointment for tomorrow at 10:30 AM',
      time: '5 min ago',
      type: 'appointment',
      read: false,
      icon: Calendar
    },
    {
      id: 2,
      title: 'Message from Patient',
      message: 'Sarah Smith: "Doctor, I have a question about my medication"',
      time: '1 hour ago',
      type: 'message',
      read: false,
      icon: MessageCircle
    },
    {
      id: 3,
      title: 'Report Uploaded',
      message: 'Michael Chen uploaded new lab reports',
      time: '3 hours ago',
      type: 'report',
      read: true,
      icon: FileText
    },
    {
      id: 4,
      title: 'Prescription Refill Request',
      message: 'Emily Johnson requested refill for Metformin',
      time: '1 day ago',
      type: 'prescription',
      read: true,
      icon: Pill
    },
    {
      id: 5,
      title: 'Reminder: Video Call',
      message: 'You have a video consultation with David Wilson in 30 minutes',
      time: '2 days ago',
      type: 'reminder',
      read: true,
      icon: Video
    }
  ];

  // Mock data for recent messages
  const recentMessages = [
    {
      id: 1,
      patientId: 1,
      patientName: 'John Doe',
      message: 'Thank you doctor, feeling much better now!',
      time: '10:30 AM',
      unread: true,
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80'
    },
    {
      id: 2,
      patientId: 2,
      patientName: 'Sarah Smith',
      message: 'When should I take the medicine?',
      time: 'Yesterday',
      unread: false,
      image: 'https://images.unsplash.com/photo-1494790108777-766ef2e6a7a3?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80'
    },
    {
      id: 3,
      patientId: 3,
      patientName: 'Michael Chen',
      message: 'My blood pressure is 120/80 today',
      time: 'Yesterday',
      unread: false,
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80'
    }
  ];

  // Mock data for reports
  const recentReports = [
    {
      id: 1,
      patientId: 1,
      patientName: 'John Doe',
      reportName: 'Blood Test Report',
      date: '2024-04-20',
      type: 'pdf',
      size: '2.4 MB',
      uploadedBy: 'Patient'
    },
    {
      id: 2,
      patientId: 2,
      patientName: 'Sarah Smith',
      reportName: 'X-Ray Chest',
      date: '2024-04-18',
      type: 'image',
      size: '5.1 MB',
      uploadedBy: 'Lab'
    },
    {
      id: 3,
      patientId: 3,
      patientName: 'Michael Chen',
      reportName: 'ECG Report',
      date: '2024-04-15',
      type: 'pdf',
      size: '1.8 MB',
      uploadedBy: 'Doctor'
    }
  ];

  // Stats data
  const stats = [
    { 
      id: 1, 
      label: 'Total Patients', 
      value: '247', 
      change: '+12 this month',
      icon: Users,
      color: 'from-violet-500 to-violet-600',
      bgColor: 'bg-violet-50'
    },
    { 
      id: 2, 
      label: "Today's Appointments", 
      value: '8', 
      change: '3 pending',
      icon: Calendar,
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50'
    },
    { 
      id: 3, 
      label: 'New Messages', 
      value: '5', 
      change: '2 unread',
      icon: MessageCircle,
      color: 'from-emerald-500 to-emerald-600',
      bgColor: 'bg-emerald-50'
    },
    { 
      id: 4, 
      label: 'Reports Pending', 
      value: '12', 
      change: '4 to review',
      icon: FileText,
      color: 'from-amber-500 to-amber-600',
      bgColor: 'bg-amber-50'
    }
  ];

  // Filter patients based on search and date
  const filteredPatients = patientsData.filter(patient => {
    const matchesSearch = patient.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         patient.condition.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (filterStatus === 'today') {
      return matchesSearch && patient.nextAppointment === selectedDate;
    } else if (filterStatus === 'upcoming') {
      return matchesSearch && patient.nextAppointment > selectedDate;
    } else if (filterStatus === 'completed') {
      return matchesSearch && patient.lastVisit < selectedDate;
    }
    return matchesSearch;
  });

  // Filter appointments by date
  const todaysAppointments = appointmentsData.filter(apt => apt.date === selectedDate);

  const unreadCount = notifications.filter(n => !n.read).length;
  const unreadMessagesCount = recentMessages.filter(m => m.unread).length;

  // Handle sending message
  const handleSendMessage = () => {
    if (messageText.trim() && selectedPatient) {
      console.log('Sending message to', selectedPatient.name, ':', messageText);
      setMessageText('');
      setShowMessageModal(false);
      // Show success toast or notification
      alert(`Message sent to ${selectedPatient.name}`);
    }
  };

  // Handle file upload
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file && selectedPatient) {
      setUploadFile(file);
      console.log('Uploading file to', selectedPatient.name, ':', file.name);
      // Simulate upload
      setTimeout(() => {
        alert(`File "${file.name}" uploaded for ${selectedPatient.name}`);
        setUploadFile(null);
        setShowUploadModal(false);
      }, 1000);
    }
  };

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
                  Doctor Dashboard
                </span>
                <p className="text-xs text-gray-500">Welcome back, Dr. Sarah Mehta</p>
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
                              notification.type === 'appointment' ? 'from-blue-500 to-blue-600' :
                              notification.type === 'message' ? 'from-purple-500 to-purple-600' :
                              notification.type === 'report' ? 'from-emerald-500 to-emerald-600' :
                              'from-amber-500 to-amber-600'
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
                        Mark all as read
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Doctor Profile */}
              <div className="flex items-center gap-3 bg-gradient-to-r from-violet-50 to-indigo-50 px-4 py-2 rounded-full border border-white/60 shadow-sm">
                <div className="relative">
                  <img 
                    src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80"
                    alt="Dr. Sarah Mehta"
                    className="w-9 h-9 rounded-full object-cover"
                  />
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></div>
                </div>
                <div className="hidden md:block">
                  <p className="text-sm font-medium text-gray-700">Dr. Sarah Mehta</p>
                  <p className="text-xs text-gray-500">Cardiologist</p>
                </div>
              </div>

              {/* Logout Button */}
              <button 
                onClick={() => navigate('/login')}
                className="p-2.5 hover:bg-gray-100 rounded-xl transition cursor-pointer group"
                title="Logout"
              >
                <LogOut size={20} className="text-gray-600 group-hover:text-red-500 transition-colors" />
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
                Good Morning, Dr. Mehta! 👩‍⚕️
                <Award size={24} className="text-yellow-300" />
              </h1>
              <p className="text-white/90 flex items-center gap-2">
                <Calendar size={16} />
                {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
              </p>
            </div>
            
            <div className="mt-4 md:mt-0 flex gap-3">
              <div className="bg-white/20 backdrop-blur-sm rounded-xl px-4 py-2">
                <p className="text-xs opacity-90">Today's Patients</p>
                <p className="font-semibold">{todaysAppointments.length} appointments</p>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-xl px-4 py-2">
                <p className="text-xs opacity-90">Unread Messages</p>
                <p className="font-semibold">{unreadMessagesCount} new</p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          {stats.map((stat) => {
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
          {['overview', 'patients', 'appointments', 'messages', 'reports'].map((tab) => (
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

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Patient List with Date Filter */}
          <div className="lg:col-span-2 space-y-6">
            {/* Date Filter and Search */}
            <div className="bg-white rounded-2xl p-6 shadow-md">
              <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                  <Users size={20} className="text-violet-600" />
                  Patient List
                </h2>
                
                <div className="flex gap-2">
                  <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="px-4 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-violet-400 text-sm"
                  />
                  <select
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value)}
                    className="px-4 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-violet-400 text-sm"
                  >
                    <option value="all">All Patients</option>
                    <option value="today">Today's Appointments</option>
                    <option value="upcoming">Upcoming</option>
                    <option value="completed">Completed</option>
                  </select>
                </div>
              </div>

              {/* Search Bar */}
              <div className="relative mb-4">
                <Search size={18} className="absolute left-3 top-3 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search patients by name or condition..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-violet-400 text-sm"
                />
              </div>

              {/* Patient List */}
              <div className="space-y-4 max-h-[500px] overflow-y-auto custom-scrollbar pr-2">
                {filteredPatients.map((patient) => (
                  <div
                    key={patient.id}
                    className="group bg-gray-50 rounded-xl p-4 hover:shadow-lg transition-all border border-gray-100"
                  >
                    <div className="flex items-start gap-4">
                      {/* Patient Image */}
                      <div className="relative">
                        <img
                          src={patient.image}
                          alt={patient.name}
                          className="w-16 h-16 rounded-xl object-cover"
                        />
                        {patient.unreadMessages > 0 && (
                          <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                            {patient.unreadMessages}
                          </span>
                        )}
                      </div>

                      {/* Patient Info */}
                      <div className="flex-1">
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="font-semibold text-gray-800">{patient.name}</h3>
                            <p className="text-xs text-gray-500">{patient.age} yrs • {patient.gender} • {patient.bloodGroup}</p>
                          </div>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            patient.status === 'active' ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-600'
                          }`}>
                            {patient.status}
                          </span>
                        </div>

                        <p className="text-sm text-gray-600 mt-1">Condition: {patient.condition}</p>
                        
                        <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                          <div className="flex items-center gap-1">
                            <Calendar size={12} />
                            <span>Last: {patient.lastVisit}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock size={12} />
                            <span>Next: {patient.nextAppointment}</span>
                          </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex items-center gap-2 mt-3">
                          <button
                            onClick={() => {
                              setSelectedPatient(patient);
                              setShowMessageModal(true);
                            }}
                            className="flex items-center gap-1 px-3 py-1.5 bg-violet-100 text-violet-700 rounded-lg text-xs font-medium hover:bg-violet-200 transition cursor-pointer"
                          >
                            <MessageCircle size={14} />
                            Message
                          </button>
                          <button
                            onClick={() => {
                              setSelectedPatient(patient);
                              setShowUploadModal(true);
                            }}
                            className="flex items-center gap-1 px-3 py-1.5 bg-blue-100 text-blue-700 rounded-lg text-xs font-medium hover:bg-blue-200 transition cursor-pointer"
                          >
                            <Upload size={14} />
                            Upload
                          </button>
                          <button className="flex items-center gap-1 px-3 py-1.5 bg-emerald-100 text-emerald-700 rounded-lg text-xs font-medium hover:bg-emerald-200 transition cursor-pointer">
                            <FileText size={14} />
                            View Reports
                          </button>
                          <button className="p-1.5 hover:bg-gray-200 rounded-lg transition">
                            <MoreVertical size={14} className="text-gray-500" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}

                {filteredPatients.length === 0 && (
                  <div className="text-center py-8">
                    <Users size={40} className="mx-auto text-gray-300 mb-3" />
                    <p className="text-gray-500">No patients found</p>
                  </div>
                )}
              </div>
            </div>

            {/* Today's Schedule */}
            <div className="bg-white rounded-2xl p-6 shadow-md">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                  <Calendar size={20} className="text-violet-600" />
                  Today's Schedule ({selectedDate})
                </h2>
                <button className="text-sm text-violet-600 hover:text-violet-700 flex items-center gap-1">
                  View Full Calendar <ChevronRight size={16} />
                </button>
              </div>

              <div className="space-y-3">
                {todaysAppointments.map((apt) => (
                  <div
                    key={apt.id}
                    className="flex items-center justify-between p-3 rounded-xl border border-gray-100 hover:border-violet-200 hover:shadow-md transition cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={apt.image}
                        alt={apt.patientName}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                      <div>
                        <p className="font-medium text-gray-800">{apt.patientName}</p>
                        <p className="text-xs text-gray-500">{apt.type} • {apt.time}</p>
                      </div>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      apt.status === 'confirmed' ? 'bg-green-100 text-green-600' :
                      apt.status === 'pending' ? 'bg-yellow-100 text-yellow-600' :
                      'bg-red-100 text-red-600'
                    }`}>
                      {apt.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Messages & Reports */}
          <div className="space-y-6">
            {/* Recent Messages */}
            <div className="bg-white rounded-2xl p-6 shadow-md">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                  <MessageCircle size={20} className="text-violet-600" />
                  Recent Messages
                  {unreadMessagesCount > 0 && (
                    <span className="text-xs bg-red-500 text-white px-2 py-0.5 rounded-full">
                      {unreadMessagesCount} new
                    </span>
                  )}
                </h2>
                <button className="text-sm text-violet-600 hover:text-violet-700">
                  View All
                </button>
              </div>

              <div className="space-y-3">
                {recentMessages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex gap-3 p-3 rounded-xl hover:bg-gray-50 transition cursor-pointer ${
                      msg.unread ? 'bg-indigo-50/30' : ''
                    }`}
                  >
                    <img
                      src={msg.image}
                      alt={msg.patientName}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <p className="font-medium text-sm text-gray-800">{msg.patientName}</p>
                        <p className="text-xs text-gray-400">{msg.time}</p>
                      </div>
                      <p className="text-xs text-gray-600 mt-1 truncate">{msg.message}</p>
                    </div>
                    {msg.unread && <span className="w-2 h-2 bg-violet-600 rounded-full"></span>}
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Reports */}
            <div className="bg-white rounded-2xl p-6 shadow-md">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                  <FileText size={20} className="text-violet-600" />
                  Recent Reports
                </h2>
                <button className="text-sm text-violet-600 hover:text-violet-700">
                  View All
                </button>
              </div>

              <div className="space-y-3">
                {recentReports.map((report) => (
                  <div
                    key={report.id}
                    className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition cursor-pointer"
                  >
                    <div className={`w-10 h-10 rounded-xl ${
                      report.type === 'pdf' ? 'bg-red-100' : 'bg-blue-100'
                    } flex items-center justify-center`}>
                      {report.type === 'pdf' ? (
                        <FileText size={18} className="text-red-600" />
                      ) : (
                        <Image size={18} className="text-blue-600" />
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-sm text-gray-800">{report.reportName}</p>
                      <p className="text-xs text-gray-500">{report.patientName} • {report.date}</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs text-gray-400">{report.size}</span>
                        <span className="text-xs text-gray-400">•</span>
                        <span className="text-xs text-gray-400">Uploaded by {report.uploadedBy}</span>
                      </div>
                    </div>
                    <button className="p-2 hover:bg-gray-200 rounded-lg transition">
                      <DownloadIcon size={14} className="text-gray-500" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl p-6 text-white shadow-lg">
              <h3 className="font-semibold mb-3 flex items-center gap-2">
                <Video size={20} />
                Quick Actions
              </h3>
              <div className="grid grid-cols-2 gap-3">
                <button className="bg-white/20 backdrop-blur-sm p-3 rounded-xl hover:bg-white/30 transition text-center">
                  <Video size={20} className="mx-auto mb-1" />
                  <span className="text-xs">Start Video Call</span>
                </button>
                <button className="bg-white/20 backdrop-blur-sm p-3 rounded-xl hover:bg-white/30 transition text-center">
                  <FileText size={20} className="mx-auto mb-1" />
                  <span className="text-xs">Write Prescription</span>
                </button>
                <button className="bg-white/20 backdrop-blur-sm p-3 rounded-xl hover:bg-white/30 transition text-center">
                  <Calendar size={20} className="mx-auto mb-1" />
                  <span className="text-xs">Schedule</span>
                </button>
                <button className="bg-white/20 backdrop-blur-sm p-3 rounded-xl hover:bg-white/30 transition text-center">
                  <Users size={20} className="mx-auto mb-1" />
                  <span className="text-xs">Add Patient</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Message Modal */}
      {showMessageModal && selectedPatient && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-2xl w-[400px] shadow-2xl overflow-hidden">
            <div className="p-4 bg-gradient-to-r from-violet-600 to-indigo-600 text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <MessageCircle size={20} />
                <h3 className="font-semibold">Message to {selectedPatient.name}</h3>
              </div>
              <button
                onClick={() => setShowMessageModal(false)}
                className="p-1 hover:bg-white/20 rounded-lg transition"
              >
                <X size={18} />
              </button>
            </div>
            <div className="p-4">
              <div className="flex items-center gap-3 mb-4 pb-3 border-b">
                <img
                  src={selectedPatient.image}
                  alt={selectedPatient.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <p className="font-medium text-gray-800">{selectedPatient.name}</p>
                  <p className="text-xs text-gray-500">{selectedPatient.phone}</p>
                </div>
              </div>
              <textarea
                placeholder="Type your message here..."
                value={messageText}
                onChange={(e) => setMessageText(e.target.value)}
                rows="4"
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-violet-400 text-sm resize-none"
              />
              <div className="flex items-center gap-2 mt-3">
                <button className="p-2 hover:bg-gray-100 rounded-lg transition">
                  <Paperclip size={18} className="text-gray-500" />
                </button>
                <button className="p-2 hover:bg-gray-100 rounded-lg transition">
                  <Smile size={18} className="text-gray-500" />
                </button>
              </div>
            </div>
            <div className="p-4 bg-gray-50 flex gap-2">
              <button
                onClick={() => setShowMessageModal(false)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-xl text-gray-700 hover:bg-gray-100 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleSendMessage}
                disabled={!messageText.trim()}
                className="flex-1 px-4 py-2 bg-gradient-to-r from-violet-600 to-indigo-600 text-white rounded-xl hover:from-violet-700 hover:to-indigo-700 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                <Send size={16} />
                Send
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Upload Modal */}
      {showUploadModal && selectedPatient && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-2xl w-[400px] shadow-2xl overflow-hidden">
            <div className="p-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Upload size={20} />
                <h3 className="font-semibold">Upload for {selectedPatient.name}</h3>
              </div>
              <button
                onClick={() => setShowUploadModal(false)}
                className="p-1 hover:bg-white/20 rounded-lg transition"
              >
                <X size={18} />
              </button>
            </div>
            <div className="p-4">
              <div className="flex items-center gap-3 mb-4 pb-3 border-b">
                <img
                  src={selectedPatient.image}
                  alt={selectedPatient.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <p className="font-medium text-gray-800">{selectedPatient.name}</p>
                  <p className="text-xs text-gray-500">Condition: {selectedPatient.condition}</p>
                </div>
              </div>
              
              <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:border-violet-400 transition cursor-pointer"
                   onClick={() => document.getElementById('file-upload').click()}>
                <Upload size={32} className="mx-auto text-gray-400 mb-2" />
                <p className="text-sm text-gray-600 mb-1">Click to upload or drag and drop</p>
                <p className="text-xs text-gray-400">PDF, Images, DICOM (max 50MB)</p>
                <input
                  id="file-upload"
                  type="file"
                  className="hidden"
                  onChange={handleFileUpload}
                  accept=".pdf,.jpg,.jpeg,.png,.dcm"
                />
              </div>

              {uploadFile && (
                <div className="mt-4 p-3 bg-green-50 rounded-lg flex items-center gap-3">
                  <FileText size={18} className="text-green-600" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-700">{uploadFile.name}</p>
                    <p className="text-xs text-gray-500">{(uploadFile.size / 1024 / 1024).toFixed(2)} MB</p>
                  </div>
                  <CheckCircle size={18} className="text-green-600" />
                </div>
              )}
            </div>
            <div className="p-4 bg-gray-50 flex gap-2">
              <button
                onClick={() => setShowUploadModal(false)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-xl text-gray-700 hover:bg-gray-100 transition"
              >
                Cancel
              </button>
              <button
                onClick={() => setShowUploadModal(false)}
                className="flex-1 px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 transition"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DoctorDashboard;