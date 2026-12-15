import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Home, Users, UserPlus, Calendar, Bell, Settings,
  LogOut, ChevronRight, Menu, X, Search, Download,
  TrendingUp, TrendingDown, MoreVertical, FileText,
  Mail, Phone, MapPin, Clock, Plus, Edit, Trash2,
  Eye, Star, Shield, Award, Activity, Heart,
  Stethoscope, Pill, AlertCircle, CheckCircle,
  BarChart3, PieChart, Percent, DollarSign
} from 'lucide-react';
import logo from '../../assets/logo.png';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activePage, setActivePage] = useState('dashboard');
  const [showNotifications, setShowNotifications] = useState(false);

  // Mock data for dashboard stats
  const residentsStats = {
    total: 111,
    change: 0.01,
    trend: 'up'
  };

  const staffStats = {
    total: 45,
    change: 12,
    trend: 'up'
  };

  const appointmentsStats = {
    total: 323,
    change: 23,
    trend: 'up',
    label: 'increase'
  };

  const retentionStats = {
    rate: 95,
    total: '1,234',
    change: 1.33,
    trend: 'down'
  };

  // Mock data for recent activities
  const recentActivities = [
    {
      id: 1,
      type: 'appointment',
      title: 'New appointment scheduled',
      description: 'Dr. Sarah with patient John Doe',
      time: '5 min ago',
      icon: Calendar,
      color: 'bg-blue-500'
    },
    {
      id: 2,
      type: 'admission',
      title: 'New resident admitted',
      description: 'Emily Johnson - Room 204',
      time: '1 hour ago',
      icon: UserPlus,
      color: 'bg-green-500'
    },
    {
      id: 3,
      type: 'discharge',
      title: 'Patient discharged',
      description: 'Michael Chen - Room 105',
      time: '3 hours ago',
      icon: LogOut,
      color: 'bg-orange-500'
    },
    {
      id: 4,
      type: 'report',
      title: 'Monthly report generated',
      description: 'April 2024 report ready',
      time: '5 hours ago',
      icon: FileText,
      color: 'bg-purple-500'
    }
  ];

  // Mock data for upcoming appointments
  const upcomingAppointments = [
    {
      id: 1,
      patient: 'John Doe',
      doctor: 'Dr. Sarah Mehta',
      time: '10:30 AM',
      type: 'Check-up',
      status: 'confirmed'
    },
    {
      id: 2,
      patient: 'Sarah Smith',
      doctor: 'Dr. Raj Kumar',
      time: '11:45 AM',
      type: 'Follow-up',
      status: 'pending'
    },
    {
      id: 3,
      patient: 'Michael Chen',
      doctor: 'Dr. Priya Sharma',
      time: '2:00 PM',
      type: 'Consultation',
      status: 'confirmed'
    }
  ];

  // Mock data for staff on duty
  const staffOnDuty = [
    {
      id: 1,
      name: 'Dr. Sarah Mehta',
      role: 'Cardiologist',
      department: 'Cardiology',
      status: 'available',
      image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80'
    },
    {
      id: 2,
      name: 'Nurse Emily Wilson',
      role: 'Head Nurse',
      department: 'Emergency',
      status: 'busy',
      image: 'https://images.unsplash.com/photo-1494790108777-766ef2e6a7a3?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80'
    },
    {
      id: 3,
      name: 'Dr. Raj Kumar',
      role: 'Cardiologist',
      department: 'Cardiology',
      status: 'available',
      image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-1.2.1&auto=format&fit=crop&w=200&q=80'
    }
  ];

  // Navigation items
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'doctors', label: 'Doctors', icon: Stethoscope },
    { id: 'nurses', label: 'Nurses', icon: Heart },
    { id: 'patients', label: 'Patients', icon: Users },
    { id: 'notices', label: 'Notices', icon: FileText },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  // Notifications data
  const notifications = [
    {
      id: 1,
      title: 'New doctor application',
      message: 'Dr. James Wilson applied for Cardiology position',
      time: '10 min ago',
      read: false
    },
    {
      id: 2,
      title: 'System update',
      message: 'Server maintenance scheduled for tonight 2 AM',
      time: '1 hour ago',
      read: false
    },
    {
      id: 3,
      title: 'Low inventory alert',
      message: 'Emergency medicines stock running low',
      time: '3 hours ago',
      read: true
    }
  ];

  const unreadCount = notifications.filter(n => !n.read).length;

  // Custom CSS
  const customStyles = `
    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(10px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @keyframes slideIn {
      from { transform: translateX(20px); opacity: 0; }
      to { transform: translateX(0); opacity: 1; }
    }
    .animate-fadeIn {
      animation: fadeIn 0.3s ease-out;
    }
    .animate-slideIn {
      animation: slideIn 0.3s ease-out;
    }
    .custom-scrollbar::-webkit-scrollbar {
      width: 4px;
    }
    .custom-scrollbar::-webkit-scrollbar-track {
      background: #f1f1f1;
      border-radius: 10px;
    }
    .custom-scrollbar::-webkit-scrollbar-thumb {
      background: #c084fc;
      border-radius: 10px;
    }
  `;

  // Render different pages based on activePage
  const renderPage = () => {
    switch(activePage) {
      case 'dashboard':
        return (
          <div className="space-y-6 animate-fadeIn">
            {/* Page Header */}
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Dashboard Overview</h1>
              <p className="text-sm text-gray-500 mt-1">Welcome back, Admin. Here's what's happening today.</p>
            </div>

            {/* Stats Cards - Matching the image style */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {/* Residents Card */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition">
                <div className="flex items-start justify-between mb-3">
                  <div className="p-2 bg-violet-100 rounded-lg">
                    <Users size={20} className="text-violet-600" />
                  </div>
                  <span className="text-xs font-medium text-gray-400">Status Management</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-800">{residentsStats.total} members</h3>
                <div className="flex items-center gap-1 mt-2">
                  {residentsStats.trend === 'up' ? (
                    <TrendingUp size={16} className="text-green-500" />
                  ) : (
                    <TrendingDown size={16} className="text-red-500" />
                  )}
                  <span className="text-sm text-gray-600">{residentsStats.change}% change</span>
                </div>
              </div>

              {/* Staff Card */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition">
                <div className="flex items-start justify-between mb-3">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <UserPlus size={20} className="text-blue-600" />
                  </div>
                  <span className="text-xs font-medium text-gray-400">Staff Management</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-800">{staffStats.total} staff</h3>
                <div className="flex items-center gap-1 mt-2">
                  <TrendingUp size={16} className="text-green-500" />
                  <span className="text-sm text-gray-600">+{staffStats.change} new this month</span>
                </div>
              </div>

              {/* Appointments Card */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition">
                <div className="flex items-start justify-between mb-3">
                  <div className="p-2 bg-emerald-100 rounded-lg">
                    <Calendar size={20} className="text-emerald-600" />
                  </div>
                  <span className="text-xs font-medium text-gray-400">Start Appointment</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-800">{appointmentsStats.total}</h3>
                <div className="flex items-center gap-1 mt-2">
                  <TrendingUp size={16} className="text-green-500" />
                  <span className="text-sm text-gray-600">{appointmentsStats.change}% {appointmentsStats.label}</span>
                </div>
              </div>

              {/* Retention Card */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition">
                <div className="flex items-start justify-between mb-3">
                  <div className="p-2 bg-amber-100 rounded-lg">
                    <Percent size={20} className="text-amber-600" />
                  </div>
                  <span className="text-xs font-medium text-gray-400">User Retention</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-800">{retentionStats.rate}%</h3>
                <div className="flex items-center gap-1 mt-2">
                  <TrendingDown size={16} className="text-red-500" />
                  <span className="text-sm text-gray-600">{retentionStats.change}% change</span>
                </div>
                <p className="text-xs text-gray-400 mt-2">Total usage: {retentionStats.total}</p>
              </div>
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {/* Activity Chart */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-gray-800">Weekly Activity</h3>
                  <button className="text-sm text-violet-600 hover:text-violet-700">View Report</button>
                </div>
                <div className="h-48 flex items-end justify-between gap-2">
                  {[65, 45, 80, 55, 70, 85, 60].map((height, i) => (
                    <div key={i} className="w-full">
                      <div className="bg-gradient-to-t from-violet-500 to-indigo-500 rounded-t-lg" style={{ height: `${height}px` }}></div>
                      <p className="text-xs text-center text-gray-500 mt-2">{['Mon','Tue','Wed','Thu','Fri','Sat','Sun'][i]}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Department Distribution */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-gray-800">Department Distribution</h3>
                  <button className="text-sm text-violet-600 hover:text-violet-700">Details</button>
                </div>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-600">Cardiology</span>
                      <span className="font-medium">35%</span>
                    </div>
                    <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-violet-500 to-indigo-500 rounded-full" style={{ width: '35%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-600">Neurology</span>
                      <span className="font-medium">25%</span>
                    </div>
                    <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full" style={{ width: '25%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-600">Pediatrics</span>
                      <span className="font-medium">20%</span>
                    </div>
                    <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-emerald-500 to-green-500 rounded-full" style={{ width: '20%' }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-600">Emergency</span>
                      <span className="font-medium">20%</span>
                    </div>
                    <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-orange-500 to-red-500 rounded-full" style={{ width: '20%' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Activity and Upcoming Appointments */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {/* Recent Activities */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h3 className="font-semibold text-gray-800 mb-4">Recent Activities</h3>
                <div className="space-y-4">
                  {recentActivities.map(activity => (
                    <div key={activity.id} className="flex items-start gap-3">
                      <div className={`w-8 h-8 rounded-lg ${activity.color} bg-opacity-20 flex items-center justify-center`}>
                        <activity.icon size={16} className={`text-${activity.color.split('-')[1]}-600`} />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-800">{activity.title}</p>
                        <p className="text-xs text-gray-500">{activity.description}</p>
                        <p className="text-xs text-gray-400 mt-1">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Upcoming Appointments */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h3 className="font-semibold text-gray-800 mb-4">Upcoming Appointments</h3>
                <div className="space-y-3">
                  {upcomingAppointments.map(apt => (
                    <div key={apt.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                      <div>
                        <p className="font-medium text-gray-800">{apt.patient}</p>
                        <p className="text-xs text-gray-500">{apt.doctor} • {apt.type}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-800">{apt.time}</p>
                        <span className={`text-xs px-2 py-0.5 rounded-full ${
                          apt.status === 'confirmed' ? 'bg-green-100 text-green-600' : 'bg-yellow-100 text-yellow-600'
                        }`}>
                          {apt.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Staff on Duty */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h3 className="font-semibold text-gray-800 mb-4">Staff on Duty</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {staffOnDuty.map(staff => (
                  <div key={staff.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                    <img src={staff.image} alt={staff.name} className="w-12 h-12 rounded-full object-cover" />
                    <div>
                      <p className="font-medium text-gray-800">{staff.name}</p>
                      <p className="text-xs text-gray-500">{staff.role} • {staff.department}</p>
                      <span className={`text-xs px-2 py-0.5 rounded-full mt-1 inline-block ${
                        staff.status === 'available' ? 'bg-green-100 text-green-600' : 'bg-orange-100 text-orange-600'
                      }`}>
                        {staff.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'doctors':
        return (
          <div className="space-y-6 animate-fadeIn">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-bold text-gray-800">Doctors Management</h1>
              <button className="bg-violet-600 text-white px-4 py-2 rounded-xl hover:bg-violet-700 transition flex items-center gap-2">
                <Plus size={18} />
                Add Doctor
              </button>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 text-center">
              <Stethoscope size={48} className="mx-auto text-gray-300 mb-3" />
              <h3 className="text-lg font-medium text-gray-700 mb-2">Doctors Page</h3>
              <p className="text-gray-500">This is a placeholder for the doctors management page. Here you can add, edit, and manage all doctors.</p>
            </div>
          </div>
        );

      case 'nurses':
        return (
          <div className="space-y-6 animate-fadeIn">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-bold text-gray-800">Nurses Management</h1>
              <button className="bg-violet-600 text-white px-4 py-2 rounded-xl hover:bg-violet-700 transition flex items-center gap-2">
                <Plus size={18} />
                Add Nurse
              </button>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 text-center">
              <Heart size={48} className="mx-auto text-gray-300 mb-3" />
              <h3 className="text-lg font-medium text-gray-700 mb-2">Nurses Page</h3>
              <p className="text-gray-500">This is a placeholder for the nurses management page. Here you can add, edit, and manage all nursing staff.</p>
            </div>
          </div>
        );

      case 'patients':
        return (
          <div className="space-y-6 animate-fadeIn">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-bold text-gray-800">Patients Management</h1>
              <button className="bg-violet-600 text-white px-4 py-2 rounded-xl hover:bg-violet-700 transition flex items-center gap-2">
                <Plus size={18} />
                Add Patient
              </button>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 text-center">
              <Users size={48} className="mx-auto text-gray-300 mb-3" />
              <h3 className="text-lg font-medium text-gray-700 mb-2">Patients Page</h3>
              <p className="text-gray-500">This is a placeholder for the patients management page. Here you can add, edit, and manage all patients.</p>
            </div>
          </div>
        );

      case 'notices':
        return (
          <div className="space-y-6 animate-fadeIn">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-bold text-gray-800">Notices Management</h1>
              <button className="bg-violet-600 text-white px-4 py-2 rounded-xl hover:bg-violet-700 transition flex items-center gap-2">
                <Plus size={18} />
                Create Notice
              </button>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 text-center">
              <FileText size={48} className="mx-auto text-gray-300 mb-3" />
              <h3 className="text-lg font-medium text-gray-700 mb-2">Notices Page</h3>
              <p className="text-gray-500">This is a placeholder for the notices management page. Here you can create and manage announcements.</p>
            </div>
          </div>
        );

      case 'notifications':
        return (
          <div className="space-y-6 animate-fadeIn">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-bold text-gray-800">Notifications</h1>
              <button className="text-violet-600 hover:text-violet-700 text-sm">Mark all as read</button>
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <div className="space-y-4">
                {notifications.map(notif => (
                  <div key={notif.id} className={`p-4 rounded-xl ${!notif.read ? 'bg-violet-50' : 'bg-gray-50'} flex items-start gap-3`}>
                    <Bell size={20} className={!notif.read ? 'text-violet-600' : 'text-gray-400'} />
                    <div className="flex-1">
                      <p className="font-medium text-gray-800">{notif.title}</p>
                      <p className="text-sm text-gray-600">{notif.message}</p>
                      <p className="text-xs text-gray-400 mt-1">{notif.time}</p>
                    </div>
                    {!notif.read && <span className="w-2 h-2 bg-violet-600 rounded-full"></span>}
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'settings':
        return (
          <div className="space-y-6 animate-fadeIn">
            <h1 className="text-2xl font-bold text-gray-800">Settings</h1>
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 text-center">
              <Settings size={48} className="mx-auto text-gray-300 mb-3" />
              <h3 className="text-lg font-medium text-gray-700 mb-2">Settings Page</h3>
              <p className="text-gray-500">This is a placeholder for the settings page. Here you can configure system preferences.</p>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <style>{customStyles}</style>
      
      {/* Sidebar */}
      <div className={`fixed inset-y-0 left-0 z-40 w-64 bg-white shadow-xl transform transition-transform duration-300 ease-in-out
${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="p-4 border-b">
            <Link to="/" className="flex items-center gap-2">
              <img src={logo} className="h-8 w-auto" alt="Hospitally" />
              <span className="font-bold text-xl bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
                Admin Panel
              </span>
            </Link>
          </div>

          {/* Navigation */}
          <div className="flex-1 overflow-y-auto py-4 custom-scrollbar">
            <nav className="space-y-1 px-3">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActivePage(item.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                      activePage === item.id
                        ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-lg'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    <Icon size={18} />
                    {item.label}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* User Profile */}
          <div className="p-4 border-t">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 flex items-center justify-center text-white font-semibold">
                A
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-700">Admin User</p>
                <p className="text-xs text-gray-500">admin@hospitally.com</p>
              </div>
              <button 
                onClick={() => {
  localStorage.removeItem('adminToken');
  localStorage.removeItem('adminData');
  navigate('/admin-login');
}}
                className="p-2 hover:bg-gray-100 rounded-lg transition"
              >
                <LogOut size={18} className="text-gray-500" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className={`transition-all duration-300 ${sidebarOpen ? 'ml-64' : 'ml-0'}`}>
        {/* Header */}
        <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-20 border-b border-white/20">
          <div className="px-6 py-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
               <button
  onClick={() => setSidebarOpen(prev => !prev)}
  className="p-2 hover:bg-gray-100 rounded-lg transition"
>
  {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
</button>

                <div className="relative">
                  <Search size={18} className="absolute left-3 top-2.5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search..."
                    className="pl-10 pr-4 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-violet-400 w-64 text-sm"
                  />
                </div>
              </div>

              <div className="flex items-center gap-3">
                {/* Notifications */}
                <div className="relative">
                  <button
                    onClick={() => setShowNotifications(!showNotifications)}
                    className="relative p-2 hover:bg-gray-100 rounded-lg transition"
                  >
                    <Bell size={20} className="text-gray-600" />
                    {unreadCount > 0 && (
                      <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                        {unreadCount}
                      </span>
                    )}
                  </button>

                  {showNotifications && (
                    <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden z-30 animate-slideIn">
                      <div className="p-3 bg-gradient-to-r from-violet-600 to-indigo-600 text-white">
                        <h3 className="font-medium">Notifications</h3>
                      </div>
                      <div className="max-h-96 overflow-y-auto">
                        {notifications.map(notif => (
                          <div key={notif.id} className="p-3 border-b hover:bg-gray-50">
                            <p className="text-sm font-medium text-gray-800">{notif.title}</p>
                            <p className="text-xs text-gray-500">{notif.message}</p>
                            <p className="text-xs text-gray-400 mt-1">{notif.time}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-gray-700">Admin</span>
                  <div className="w-8 h-8 rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 flex items-center justify-center text-white font-semibold text-sm">
                    A
                  </div>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-6">
          {renderPage()}
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;