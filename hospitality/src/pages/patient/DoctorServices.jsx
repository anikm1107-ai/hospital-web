import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, Star, Calendar, Clock, ChevronRight, 
  CheckCircle, CreditCard, Download, X, Lock,
  Phone, MapPin, Award, Circle, ChevronLeft,
  ChevronDown, Printer, FileText, Image
} from 'lucide-react';

// Mock data for doctors
const doctorsData = [
  {
    id: 1,
    name: 'Dr. Sarah Mehta',
    specialty: 'Cardiologist',
    experience: '8 yrs',
    rating: 4.6,
    reviews: 124,
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
    education: 'MBBS, MD - Cardiology',
    hospital: 'Apollo Hospital',
    location: 'Mumbai',
    fee: 850,
    availability: ['Mon', 'Wed', 'Fri'],
    nextAvailable: 'Tomorrow 10:00 AM'
  },
  {
    id: 2,
    name: 'Dr. Raj Kumar',
    specialty: 'Cardiologist',
    experience: '8 yrs',
    rating: 4.6,
    reviews: 98,
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
    education: 'MBBS, MD - Cardiology',
    hospital: 'Fortis Hospital',
    location: 'Delhi',
    fee: 750,
    availability: ['Tue', 'Thu', 'Sat'],
    nextAvailable: 'Today 3:30 PM'
  },
  {
    id: 3,
    name: 'Dr. Priya Sharma',
    specialty: 'Cardiologist',
    experience: '12 yrs',
    rating: 4.8,
    reviews: 210,
    image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
    education: 'MBBS, MD - Cardiology, DM',
    hospital: 'Max Healthcare',
    location: 'Gurgaon',
    fee: 1200,
    availability: ['Mon', 'Thu', 'Sat'],
    nextAvailable: 'Tomorrow 2:00 PM'
  },
  {
    id: 4,
    name: 'Dr. Amit Patel',
    specialty: 'Cardiologist',
    experience: '15 yrs',
    rating: 4.9,
    reviews: 312,
    image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
    education: 'MBBS, MD - Cardiology, DM',
    hospital: 'AIIMS',
    location: 'Delhi',
    fee: 1500,
    availability: ['Mon', 'Wed', 'Fri'],
    nextAvailable: 'Today 4:30 PM'
  }
];

// Available specialties
const specialties = ['Cardiology', 'Neurology', 'Orthopedics', 'Pediatrics', 'Dermatology'];

const DoctorServices = () => {
  const navigate = useNavigate();
  const [selectedSpecialty, setSelectedSpecialty] = useState('Cardiology');
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [step, setStep] = useState(1); // 1: Doctor list, 2: Date & Time, 3: Review & Pay, 4: Confirm
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [showDownloadMenu, setShowDownloadMenu] = useState(false);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [searchQuery, setSearchQuery] = useState('');

  // Generate unavailable dates relative to today
  const today = new Date();

  const makeDate = (daysAhead) => {
    const d = new Date(today);
    d.setDate(today.getDate() + daysAhead);
    return d.toISOString().split("T")[0];
  };

  // Unavailable dates
  const unavailableDates = [
    makeDate(2),
    makeDate(4),
    makeDate(6),
    makeDate(8),
  ];

  // Unavailable time slots for specific days
  const unavailableSlots = {
    [makeDate(1)]: ["9:00 AM", "10:00 AM", "4:00 PM"],
    [makeDate(2)]: ["11:00 AM", "12:00 PM", "2:00 PM", "5:00 PM"],
    [makeDate(3)]: ["9:00 AM", "3:00 PM", "4:30 PM"],
    [makeDate(4)]: ["10:00 AM", "11:30 AM", "1:00 PM", "5:30 PM"],
    [makeDate(5)]: ["9:30 AM", "12:30 PM", "3:30 PM"],
    [makeDate(6)]: ["10:30 AM", "2:30 PM", "5:00 PM"],
  };

  const getDates = () => {
    const dates = [];
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    
    // Get first day of month
    const firstDay = new Date(year, month, 1);
    const startingDay = firstDay.getDay(); // 0 = Sunday, 1 = Monday, etc.
    
    // Adjust for Monday start (if Sunday = 0, Monday = 1, we need Monday = 0)
    const startOffset = startingDay === 0 ? 6 : startingDay - 1;
    
    // Get days in month
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    
    // Previous month days to fill
    const prevMonth = new Date(year, month, 0);
    const daysInPrevMonth = prevMonth.getDate();
    
    // Create array of 42 cells (6 rows x 7 days)
    for (let i = 0; i < 42; i++) {
      let dateObj;
      let dayNumber;
      let isCurrentMonth = true;
      
      if (i < startOffset) {
        // Previous month days
        dayNumber = daysInPrevMonth - startOffset + i + 1;
        dateObj = new Date(year, month - 1, dayNumber);
        isCurrentMonth = false;
      } else if (i >= startOffset + daysInMonth) {
        // Next month days
        dayNumber = i - (startOffset + daysInMonth) + 1;
        dateObj = new Date(year, month + 1, dayNumber);
        isCurrentMonth = false;
      } else {
        // Current month days
        dayNumber = i - startOffset + 1;
        dateObj = new Date(year, month, dayNumber);
        isCurrentMonth = true;
      }
      
      const fullDate = dateObj.toISOString().split("T")[0];
      
      dates.push({
        day: dateObj.toLocaleDateString('en-US', { weekday: 'short' }).toUpperCase(),
        date: dateObj.getDate(),
        month: dateObj.toLocaleDateString('en-US', { month: 'short' }),
        fullDate,
        isCurrentMonth,
        available: !unavailableDates.includes(fullDate) && isCurrentMonth
      });
    }
    
    return dates;
  };

  // Generate time slots
  const getTimeSlots = () => {
    return [
      '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', 
      '11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM',
      '2:00 PM', '2:30 PM', '3:00 PM', '3:30 PM',
      '4:00 PM', '4:30 PM', '5:00 PM', '5:30 PM'
    ];
  };

  const dates = getDates();
  const timeSlots = getTimeSlots();

  const handleDoctorSelect = (doctor) => {
    setSelectedDoctor(doctor);
    setStep(2);
  };

  const handleDateTimeSelect = () => {
    if (selectedDate && selectedTime) {
      setStep(3);
    }
  };

  const handlePayment = () => {
    setStep(4);
  };

  const isSlotDisabled = (time) => {
    if (!selectedDate) return false;
    return unavailableSlots[selectedDate.fullDate]?.includes(time);
  };

  const handleConfirm = () => {
    navigate('/patient-dashboard');
  };

  const handleDownloadReceipt = (format) => {
    setShowDownloadMenu(false);
    // In real app, trigger download based on format
    console.log(`Downloading receipt as ${format}`);
    alert(`Receipt downloaded as ${format.toUpperCase()}`);
  };

  const goToPreviousMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
    setSelectedDate(null);
    setSelectedTime(null);
  };

  const goToNextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
    setSelectedDate(null);
    setSelectedTime(null);
  };

  // Filter doctors based on search
  const filteredDoctors = doctorsData.filter(doctor => 
    doctor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    doctor.specialty.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Custom CSS as a string constant
  const customStyles = `
    .custom-scrollbar::-webkit-scrollbar {
      width: 6px;
    }
    .custom-scrollbar::-webkit-scrollbar-track {
      background: #f1f1f1;
      border-radius: 10px;
    }
    .custom-scrollbar::-webkit-scrollbar-thumb {
      background: #c4b5fd;
      border-radius: 10px;
    }
    .custom-scrollbar::-webkit-scrollbar-thumb:hover {
      background: #a78bfa;
    }
    @keyframes glow {
      0%, 100% { opacity: 0.3; }
      50% { opacity: 0.6; }
    }
    .animate-glow {
      animation: glow 2s ease-in-out infinite;
    }
  `;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-indigo-50">
      {/* Inject custom styles */}
      <style>{customStyles}</style>
      
      {/* Header with shadow */}
      <div className="bg-white/80 backdrop-blur-md shadow-lg sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => step === 1 ? navigate('/patient-dashboard') : setStep(step - 1)}
              className="p-2 hover:bg-gray-100 rounded-full transition shadow-sm hover:shadow cursor-pointer"
            >
              <ArrowLeft size={20} className="text-gray-600" />
            </button>
            <h1 className="text-lg font-semibold bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
              {step === 1 && 'Choose Doctor'}
              {step === 2 && 'Select Date & Time'}
              {step === 3 && 'Review & Pay'}
              {step === 4 && 'Booking Confirmed'}
            </h1>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-5">
        {/* Step 1: Choose Doctor - Enhanced UI with 80% width */}
        {step === 1 && (
          <div className="w-4/5 mx-auto bg-gradient-to-br from-[#F4F2FF] to-[#E9E6FF] rounded-3xl p-6 shadow-[0_20px_40px_-15px_rgba(93,63,211,0.3)] border border-white/50 backdrop-blur-sm">

            {/* Title with icon */}
            <div className="flex items-center gap-2 mb-4">
              <div className="w-1 h-6 bg-gradient-to-b from-violet-600 to-indigo-600 rounded-full"></div>
              <h2 className="text-lg font-semibold text-gray-700">Choose Doctor</h2>
            </div>

            {/* Inner Panel with inset shadow */}
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-[inset_0_2px_10px_rgba(255,255,255,0.8),0_8px_20px_-8px_rgba(0,0,0,0.1)] border border-white">

              {/* Speciality + Search */}
              <div className="flex gap-4 mb-6">
                {/* Dropdown with shadow */}
                <div className="relative flex-1">
                  <select
                    value={selectedSpecialty}
                    onChange={(e) => setSelectedSpecialty(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border-0 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-violet-400 text-sm appearance-none shadow-inner cursor-pointer"
                  >
                    {specialties.map((sp) => (
                      <option key={sp}>{sp}</option>
                    ))}
                  </select>
                  <ChevronDown size={16} className="absolute right-4 top-3.5 text-gray-400" />
                </div>

                {/* Search with shadow */}
                <input
                  type="text"
                  placeholder="Search doctor..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1 px-4 py-3 rounded-xl border-0 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-violet-400 text-sm shadow-inner"
                />
              </div>

              {/* Doctor List - Grid layout for more space */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
                {filteredDoctors.map((doctor) => (
                  <div
                    key={doctor.id}
                    className="group relative bg-white rounded-xl p-4 border border-gray-100 hover:border-violet-200 transition-all duration-300 hover:shadow-[0_10px_25px_-8px_rgba(93,63,211,0.4)]"
                  >
                    {/* Hover glow effect */}
                    <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-violet-600/5 to-indigo-600/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    
                    <div className="relative flex items-center justify-between">
                      {/* Left */}
                      <div className="flex items-center gap-4">
                        {/* Avatar with shadow */}
                        <div className="relative">
                          <img
                            src={doctor.image}
                            alt={doctor.name}
                            className="w-16 h-16 rounded-xl object-cover shadow-md"
                          />
                          <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></div>
                        </div>

                        {/* Info */}
                        <div>
                          <h3 className="font-semibold text-gray-800">
                            {doctor.name}
                          </h3>
                          <p className="text-sm text-gray-500">
                            {doctor.specialty} · {doctor.experience}
                          </p>

                          {/* Rating with dot */}
                          <div className="flex items-center gap-1 mt-1">
                            <span className="w-2 h-2 bg-green-500 rounded-full shadow-glow"></span>
                            <span className="text-sm text-gray-600 font-medium">
                              {doctor.rating} <span className="text-gray-400">({doctor.reviews})</span>
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Book Button with gradient */}
                      <button
                        onClick={() => handleDoctorSelect(doctor)}
                        className="bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white px-5 py-2.5 rounded-lg text-sm font-medium shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5 cursor-pointer"
                      >
                        Book
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Date & Time with Working Calendar Navigation - 80% width */}
        {step === 2 && selectedDoctor && (
          <div className="w-4/5 mx-auto bg-gradient-to-br from-[#F4F2FF] to-[#E9E6FF] rounded-3xl p-6 shadow-[0_20px_40px_-15px_rgba(93,63,211,0.3)] border border-white/50 backdrop-blur-sm">

            {/* Selected Doctor Pill */}
            <div className="bg-white/80 backdrop-blur-sm rounded-full p-3 mb-4 shadow-sm flex items-center gap-3">
              <img
                src={selectedDoctor.image}
                alt={selectedDoctor.name}
                className="w-10 h-10 rounded-full object-cover"
              />
              <span className="text-base font-medium text-gray-700">{selectedDoctor.name}</span>
              <span className="text-sm text-gray-500">· {selectedDoctor.specialty}</span>
            </div>

            {/* Month Header with Navigation */}
            <div className="flex items-center justify-between mb-4">
              <button 
                onClick={goToPreviousMonth}
                className="w-10 h-10 flex items-center justify-center bg-white rounded-full shadow-md hover:shadow-lg transition hover:scale-105 cursor-pointer"
              >
                <ChevronLeft size={20} className="text-gray-600" />
              </button>
              <h2 className="font-semibold text-gray-700 bg-white/60 backdrop-blur-sm px-6 py-2 rounded-full shadow-sm">
                {currentMonth.toLocaleString('default', { month: 'long', year: 'numeric' })}
              </h2>
              <button 
                onClick={goToNextMonth}
                className="w-10 h-10 flex items-center justify-center bg-white rounded-full shadow-md hover:shadow-lg transition hover:scale-105 cursor-pointer"
              >
                <ChevronRight size={20} className="text-gray-600" />
              </button>
            </div>

            {/* Calendar Panel */}
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-[inset_0_2px_10px_rgba(255,255,255,0.8),0_8px_20px_-8px_rgba(0,0,0,0.1)] border border-white">

              {/* Days of week */}
              <div className="grid grid-cols-7 text-center text-sm font-medium text-gray-400 mb-3">
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(d => (
                  <div key={d} className="py-1">{d}</div>
                ))}
              </div>

              {/* Dates Grid */}
              <div className="grid grid-cols-7 gap-2 mb-6">
                {dates.map((date, index) => {
                  const selected = selectedDate?.fullDate === date.fullDate;

                  return (
                    <button
                      key={index}
                      onClick={() => date.available && setSelectedDate(date)}
                      disabled={!date.available}
                      className="flex justify-center cursor-pointer"
                    >
                      <div
                        className={`
                          relative w-12 h-12 flex items-center justify-center text-base font-medium rounded-full transition-all duration-200
                          ${selected
                            ? 'bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-[0_5px_15px_-3px_rgba(93,63,211,0.5)] scale-110'
                            : date.available
                            ? 'text-gray-700 hover:bg-violet-50 hover:shadow-md cursor-pointer'
                            : 'text-gray-300 cursor-not-allowed opacity-50'}
                          ${!date.isCurrentMonth && !selected ? 'text-gray-300' : ''}
                        `}
                      >
                        {date.date}

                        {/* Underline indicator for available dates */}
                        {!selected && date.available && date.isCurrentMonth && (
                          <span className="absolute bottom-1.5 w-5 h-0.5 rounded-full bg-gradient-to-r from-violet-400 to-indigo-400"></span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Available Slots */}
              {selectedDate && (
                <>
                  <div className="flex items-center gap-2 mb-4">
                    <Clock size={18} className="text-violet-600" />
                    <h3 className="text-base font-medium text-gray-700">Available Slots</h3>
                    <span className="text-xs bg-green-100 text-green-600 px-2 py-0.5 rounded-full">
                      {timeSlots.filter(t => !isSlotDisabled(t)).length} slots available
                    </span>
                  </div>

                  <div className="grid grid-cols-4 md:grid-cols-6 gap-3">
                    {timeSlots.map((time, index) => {
                      const disabled = isSlotDisabled(time);
                      const selected = selectedTime === time;

                      return (
                        <button
                          key={index}
                          disabled={disabled}
                          onClick={() => !disabled && setSelectedTime(time)}
                          className={`
                            py-3 rounded-xl text-sm font-medium transition-all duration-200 cursor-pointer
                            ${disabled
                              ? 'bg-gray-100 text-gray-300 cursor-not-allowed line-through opacity-70'
                              : selected
                              ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-[0_5px_15px_-3px_rgba(93,63,211,0.4)] transform scale-105'
                              : 'bg-gray-100 text-gray-700 hover:bg-violet-100 hover:shadow-md'}
                          `}
                        >
                          {time}
                        </button>
                      );
                    })}
                  </div>

                  {/* Confirm Button with enhanced shadow */}
                  {selectedTime && (
                    <button
                      onClick={handleDateTimeSelect}
                      className="w-full mt-6 py-4 rounded-xl text-white font-semibold
                      bg-gradient-to-r from-violet-600 to-indigo-600 shadow-[0_10px_20px_-8px_rgba(93,63,211,0.6)] hover:shadow-[0_15px_25px_-8px_rgba(93,63,211,0.7)] hover:scale-[1.02] transition-all duration-300 cursor-pointer"
                    >
                      Confirm Appointment
                    </button>
                  )}
                </>
              )}
            </div>
          </div>
        )}

        {/* Step 3: Review & Pay - Enhanced with 80% width */}
        {step === 3 && selectedDoctor && selectedDate && selectedTime && (
          <div className="w-4/5 mx-auto space-y-5">
            {/* Title with gradient */}
            <h2 className="text-2xl font-bold bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
              Review & Pay
            </h2>

            {/* Two column layout for more space */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Left Column - Booking Summary */}
              <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-[0_15px_30px_-10px_rgba(0,0,0,0.15),0_0_0_1px_rgba(255,255,255,0.8)_inset]">
                <h3 className="font-semibold text-gray-700 mb-4">Booking Summary</h3>
                
                <div className="flex items-center gap-4 mb-6">
                  <div className="relative">
                    <img
                      src={selectedDoctor.image}
                      alt={selectedDoctor.name}
                      className="w-20 h-20 rounded-xl object-cover shadow-lg"
                    />
                    <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-white"></div>
                  </div>

                  <div>
                    <p className="font-semibold text-gray-800 text-lg">{selectedDoctor.name}</p>
                    <p className="text-sm text-gray-500 flex items-center gap-1 mt-1">
                      <Calendar size={14} className="text-violet-500" />
                      {selectedDate.month} {selectedDate.date}, {selectedTime}
                    </p>
                    <p className="text-xs text-gray-400 mt-1">{selectedDoctor.specialty}</p>
                  </div>
                </div>

                {/* Fee Breakdown */}
                <div className="space-y-3 border-t pt-4">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-600">Consultation Fee</span>
                    <span className="font-medium">₹{selectedDoctor.fee}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-600">Platform Fee</span>
                    <span className="font-medium">₹50</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-600">GST (18%)</span>
                    <span className="font-medium">₹{(selectedDoctor.fee * 0.18).toFixed(0)}</span>
                  </div>
                  
                  {/* Total */}
                  <div className="flex justify-between items-center border-t pt-3 mt-2">
                    <span className="font-semibold text-gray-800">Total</span>
                    <span className="font-bold text-2xl text-violet-600">
                      ₹{selectedDoctor.fee + 50 + Math.round(selectedDoctor.fee * 0.18)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Column - Payment */}
              <div className="space-y-5">
                {/* Payment Methods with shadow */}
                <div className="bg-white/90 backdrop-blur-sm rounded-xl p-6 shadow-[0_10px_20px_-8px_rgba(0,0,0,0.1)]">
                  <h3 className="font-medium text-gray-600 mb-4">Payment Method</h3>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { id: 'upi', label: 'UPI', icon: '📱' },
                      { id: 'card', label: 'Card', icon: '💳' },
                      { id: 'wallet', label: 'Wallet', icon: '👛' }
                    ].map((method) => (
                      <button
                        key={method.id}
                        onClick={() => setPaymentMethod(method.id)}
                        className={`
                          py-4 rounded-xl font-medium transition-all duration-200 flex flex-col items-center gap-2 cursor-pointer
                          ${paymentMethod === method.id
                            ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-[0_5px_15px_-3px_rgba(93,63,211,0.4)] scale-105'
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200 hover:shadow-md'}
                        `}
                      >
                        <span className="text-xl">{method.icon}</span>
                        <span>{method.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Pay Button */}
                <button
                  onClick={handlePayment}
                  className="w-full bg-gradient-to-r from-violet-600 to-indigo-600 text-white py-5 rounded-xl font-semibold text-lg shadow-[0_15px_25px_-8px_rgba(93,63,211,0.5)] hover:shadow-[0_20px_30px_-8px_rgba(93,63,211,0.7)] hover:scale-[1.02] transition-all duration-300 cursor-pointer"
                >
                  Pay ₹{selectedDoctor.fee + 50 + Math.round(selectedDoctor.fee * 0.18)}
                </button>

                {/* Secure payment note */}
                <p className="text-xs text-gray-400 text-center flex items-center justify-center gap-1">
                  <Lock size={12} /> Secure payment powered by Razorpay
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Step 4: Booking Confirmed with Download Receipt - 80% width */}
        {step === 4 && selectedDoctor && selectedDate && selectedTime && (
          <div className="w-4/5 mx-auto bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-[0_30px_50px_-20px_rgba(0,0,0,0.3),0_0_0_1px_rgba(255,255,255,0.9)_inset]">

            {/* Success Icon with glow */}
            <div className="relative mb-6">
              <div className="absolute inset-0 bg-green-400 rounded-full blur-xl opacity-30 animate-pulse"></div>
              <div className="w-24 h-24 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center mx-auto shadow-[0_10px_20px_-5px_rgba(34,197,94,0.5)]">
                <CheckCircle size={48} className="text-white" />
              </div>
            </div>

            <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">
              Booking Confirmed!
            </h2>

            <p className="text-center text-gray-500 mb-8 bg-gray-100 py-2 px-6 rounded-full w-fit mx-auto shadow-inner">
              Appointment ID: #{Math.floor(Math.random()*9000+1000)}
            </p>

            {/* Two column layout for confirmation details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              {/* Left - Doctor Info */}
              <div className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-6 shadow-[inset_0_2px_4px_rgba(255,255,255,0.8),0_8px_15px_-8px_rgba(0,0,0,0.2)] border border-gray-100">
                <div className="flex items-center gap-4 mb-4">
                  <img
                    src={selectedDoctor.image}
                    alt={selectedDoctor.name}
                    className="w-16 h-16 rounded-xl object-cover shadow-md"
                  />
                  <div>
                    <p className="font-semibold text-gray-800 text-lg">{selectedDoctor.name}</p>
                    <p className="text-sm text-gray-500">{selectedDoctor.specialty}</p>
                    <p className="text-xs text-gray-400 mt-1">{selectedDoctor.hospital}</p>
                  </div>
                </div>
              </div>

              {/* Right - Appointment Details with checkmarks */}
              <div className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-6 shadow-[inset_0_2px_4px_rgba(255,255,255,0.8),0_8px_15px_-8px_rgba(0,0,0,0.2)] border border-gray-100">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-7 h-7 bg-green-100 rounded-full flex items-center justify-center">
                      <CheckCircle size={16} className="text-green-600" />
                    </div>
                    <span className="text-gray-700 text-lg">
                      {selectedDate.month} {selectedDate.date}, 2024
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <div className="w-7 h-7 bg-green-100 rounded-full flex items-center justify-center">
                      <Clock size={16} className="text-green-600" />
                    </div>
                    <span className="text-gray-700 text-lg">{selectedTime}</span>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <div className="w-7 h-7 bg-green-100 rounded-full flex items-center justify-center">
                      <CheckCircle size={16} className="text-green-600" />
                    </div>
                    <span className="text-gray-700 text-lg">{selectedDoctor.name}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Download Receipt Button with Dropdown */}
            <div className="relative mb-4">
              <button
                onClick={() => setShowDownloadMenu(!showDownloadMenu)}
                className="w-full bg-gradient-to-r from-gray-700 to-gray-800 text-white py-4 rounded-xl font-medium hover:from-gray-800 hover:to-gray-900 transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2 cursor-pointer text-lg"
              >
                <Download size={20} />
                Download Receipt
              </button>

              {/* Download Format Dropdown */}
              {showDownloadMenu && (
                <div className="absolute bottom-full mb-2 left-0 right-0 bg-white rounded-xl shadow-2xl border border-gray-200 overflow-hidden animate-in slide-in-from-bottom-2 duration-200">
                  <button
                    onClick={() => handleDownloadReceipt('pdf')}
                    className="w-full px-4 py-4 text-left hover:bg-gradient-to-r hover:from-violet-50 hover:to-indigo-50 text-base font-medium flex items-center gap-3 transition cursor-pointer"
                  >
                    <FileText size={18} className="text-red-500" />
                    Download as PDF
                  </button>
                  <button
                    onClick={() => handleDownloadReceipt('png')}
                    className="w-full px-4 py-4 text-left hover:bg-gradient-to-r hover:from-violet-50 hover:to-indigo-50 text-base font-medium flex items-center gap-3 border-t border-gray-100 transition cursor-pointer"
                  >
                    <Image size={18} className="text-blue-500" />
                    Download as PNG
                  </button>
                  <button
                    onClick={() => handleDownloadReceipt('print')}
                    className="w-full px-4 py-4 text-left hover:bg-gradient-to-r hover:from-violet-50 hover:to-indigo-50 text-base font-medium flex items-center gap-3 border-t border-gray-100 transition cursor-pointer"
                  >
                    <Printer size={18} className="text-gray-600" />
                    Print Receipt
                  </button>
                </div>
              )}
            </div>

            {/* Go to Dashboard Button */}
            <button
              onClick={handleConfirm}
              className="w-full bg-gradient-to-r from-violet-600 to-indigo-600 text-white py-4 rounded-xl font-semibold hover:from-violet-700 hover:to-indigo-700 transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2 cursor-pointer text-lg"
            >
              Go to Dashboard
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default DoctorServices;