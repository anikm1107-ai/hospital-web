import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, Star, Calendar, Clock, ChevronRight, 
  CheckCircle, CreditCard, Download, X, Lock,
  Phone, MapPin, Award, Circle, ChevronLeft,
  ChevronDown, Printer, FileText, Image, Search,
  FlaskRound, Microscope, Activity, Heart, Brain,
  Droplets, Scissors, Syringe, Thermometer
} from 'lucide-react';

// Mock data for diagnostic tests
const testsData = [
  {
    id: 1,
    name: 'Blood Test',
    category: 'Popular Tests',
    price: 20,
    description: 'Complete blood count (CBC)',
    preparation: 'Fasting required for 8-10 hours',
    duration: '15 mins',
    image: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
    icon: Droplets,
    color: 'from-red-500 to-red-600'
  },
  {
    id: 2,
    name: 'MRI Scan',
    category: 'Popular Tests',
    price: 120,
    description: 'Magnetic Resonance Imaging',
    preparation: 'Remove metal objects, no specific fasting',
    duration: '30-45 mins',
    image: 'https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
    icon: Activity,
    color: 'from-blue-500 to-blue-600'
  },
  {
    id: 3,
    name: 'COVID-19 Test',
    category: 'Popular Tests',
    price: 30,
    description: 'RT-PCR Test',
    preparation: 'No special preparation required',
    duration: '10 mins',
    image: 'https://images.unsplash.com/photo-1584036561584-b03c19da874c?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
    icon: Microscope,
    color: 'from-purple-500 to-purple-600'
  },
  {
    id: 4,
    name: 'X-Ray Chest',
    category: 'Radiology',
    price: 45,
    description: 'Chest X-Ray',
    preparation: 'Remove jewelry, wear hospital gown',
    duration: '10 mins',
    image: 'https://images.unsplash.com/photo-1516069677018-378515003435?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
    icon: Activity,
    color: 'from-amber-500 to-amber-600'
  },
  {
    id: 5,
    name: 'ECG',
    category: 'Cardiology',
    price: 35,
    description: 'Electrocardiogram',
    preparation: 'Avoid oily skin, no lotions',
    duration: '15 mins',
    image: 'https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
    icon: Heart,
    color: 'from-rose-500 to-rose-600'
  },
  {
    id: 6,
    name: 'Thyroid Test',
    category: 'Hormone Tests',
    price: 25,
    description: 'T3, T4, TSH',
    preparation: 'Fasting required',
    duration: '10 mins',
    image: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
    icon: Activity,
    color: 'from-emerald-500 to-emerald-600'
  }
];

// Categories for filter
const categories = ['All Tests', 'Popular Tests', 'Radiology', 'Cardiology', 'Hormone Tests', 'Pathology'];

const DiagnosticsServices = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState('All Tests');
  const [selectedTests, setSelectedTests] = useState([]);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [step, setStep] = useState(1); // 1: Test list, 2: Date & Time, 3: Review & Pay, 4: Confirm
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [showDownloadMenu, setShowDownloadMenu] = useState(false);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [searchQuery, setSearchQuery] = useState('');
  const [showCart, setShowCart] = useState(false);

  // Calculate total price
  const totalPrice = selectedTests.reduce((sum, test) => sum + test.price, 0);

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
    
    // Adjust for Monday start
    const startOffset = startingDay === 0 ? 6 : startingDay - 1;
    
    // Get days in month
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    
    // Previous month days to fill
    const prevMonth = new Date(year, month, 0);
    const daysInPrevMonth = prevMonth.getDate();
    
    // Create array of 42 cells
    for (let i = 0; i < 42; i++) {
      let dateObj;
      let dayNumber;
      let isCurrentMonth = true;
      
      if (i < startOffset) {
        dayNumber = daysInPrevMonth - startOffset + i + 1;
        dateObj = new Date(year, month - 1, dayNumber);
        isCurrentMonth = false;
      } else if (i >= startOffset + daysInMonth) {
        dayNumber = i - (startOffset + daysInMonth) + 1;
        dateObj = new Date(year, month + 1, dayNumber);
        isCurrentMonth = false;
      } else {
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

  const handleAddToCart = (test) => {
    if (!selectedTests.find(t => t.id === test.id)) {
      setSelectedTests([...selectedTests, test]);
    }
  };

  const handleRemoveFromCart = (testId) => {
    setSelectedTests(selectedTests.filter(t => t.id !== testId));
  };

  const handleProceedToBooking = () => {
    if (selectedTests.length > 0) {
      setStep(2);
    }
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

  // Filter tests based on search and category
  const filteredTests = testsData.filter(test => {
    const matchesSearch = test.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         test.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All Tests' || test.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Custom CSS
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
      
      {/* Header */}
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
              {step === 1 && 'Book Test / Package'}
              {step === 2 && 'Select Date & Time'}
              {step === 3 && 'Review & Pay'}
              {step === 4 && 'Booking Confirmed'}
            </h1>
          </div>

          {/* Progress Steps */}
          {step > 1 && (
            <div className="flex items-center justify-between mt-4 px-2 max-w-md mx-auto">
              {[1, 2, 3, 4].map((s) => (
                <div key={s} className="flex items-center">
                  <div className={`flex items-center justify-center w-8 h-8 rounded-full ${
                    s <= step ? 'bg-violet-600 text-white' : 'bg-gray-200 text-gray-500'
                  }`}>
                    {s < step ? <CheckCircle size={16} /> : s}
                  </div>
                  {s < 4 && (
                    <div className={`w-12 h-1 mx-1 rounded ${
                      s < step ? 'bg-violet-600' : 'bg-gray-200'
                    }`} />
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-5">
        {/* Step 1: Book Test / Package */}
        {step === 1 && (
          <div className="w-4/5 mx-auto">
            {/* Header with Cart */}
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
                Find Your Test
              </h2>
              {selectedTests.length > 0 && (
                <button
                  onClick={() => setShowCart(!showCart)}
                  className="relative bg-white px-4 py-2 rounded-full shadow-md hover:shadow-lg transition cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <span>🛒 Cart</span>
                    <span className="bg-violet-600 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm">
                      {selectedTests.length}
                    </span>
                  </span>
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Left Column - Search and Categories */}
              <div className="lg:col-span-1">
                <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-5 shadow-[0_10px_25px_-10px_rgba(0,0,0,0.1)] border border-white sticky top-24">
                  
                  {/* Search */}
                  <div className="relative mb-5">
                    <Search size={18} className="absolute left-3 top-3 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search tests..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 rounded-xl border-0 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-violet-400 text-sm shadow-inner"
                    />
                  </div>

                  {/* Categories */}
                  <h3 className="font-semibold text-gray-700 mb-3">Categories</h3>
                  <div className="space-y-2">
                    {categories.map((category) => (
                      <button
                        key={category}
                        onClick={() => setSelectedCategory(category)}
                        className={`w-full text-left px-3 py-2 rounded-lg text-sm transition cursor-pointer ${
                          selectedCategory === category
                            ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-md'
                            : 'hover:bg-gray-100 text-gray-600'
                        }`}
                      >
                        {category}
                      </button>
                    ))}
                  </div>

                  {/* Cart Summary */}
                  {showCart && selectedTests.length > 0 && (
                    <div className="mt-6 pt-4 border-t">
                      <h3 className="font-semibold text-gray-700 mb-3">Your Cart</h3>
                      <div className="space-y-2 max-h-40 overflow-y-auto custom-scrollbar">
                        {selectedTests.map(test => (
                          <div key={test.id} className="flex items-center justify-between text-sm">
                            <span className="text-gray-600">{test.name}</span>
                            <div className="flex items-center gap-2">
                              <span className="font-medium">${test.price}</span>
                              <button
                                onClick={() => handleRemoveFromCart(test.id)}
                                className="text-red-500 hover:text-red-700 text-xs cursor-pointer"
                              >
                                ✕
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="flex justify-between mt-3 pt-2 border-t font-semibold">
                        <span>Total:</span>
                        <span className="text-violet-600">${totalPrice}</span>
                      </div>
                      <button
                        onClick={handleProceedToBooking}
                        className="w-full mt-4 bg-gradient-to-r from-violet-600 to-indigo-600 text-white py-3 rounded-lg font-medium shadow-md hover:shadow-lg transition cursor-pointer"
                      >
                        Proceed to Book
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Right Column - Test List */}
              <div className="lg:col-span-2">
                {/* Popular Tests Section */}
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-700 mb-3">Popular Tests</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {filteredTests.filter(t => t.category === 'Popular Tests').map((test) => (
                      <div
                        key={test.id}
                        className="bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition-all border border-gray-100"
                      >
                        <div className="flex items-start gap-3">
                          <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${test.color} flex items-center justify-center text-white`}>
                            <test.icon size={24} />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold text-gray-800">{test.name}</h4>
                            <p className="text-xs text-gray-500 mt-1">{test.description}</p>
                            <div className="flex items-center justify-between mt-2">
                              <span className="font-bold text-violet-600">${test.price}</span>
                              <button
                                onClick={() => handleAddToCart(test)}
                                disabled={selectedTests.find(t => t.id === test.id)}
                                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition cursor-pointer ${
                                  selectedTests.find(t => t.id === test.id)
                                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                    : 'bg-violet-600 text-white hover:bg-violet-700'
                                }`}
                              >
                                {selectedTests.find(t => t.id === test.id) ? 'Added' : 'Add to Cart'}
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* All Tests */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-700 mb-3">All Tests</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {filteredTests.filter(t => t.category !== 'Popular Tests').map((test) => (
                      <div
                        key={test.id}
                        className="bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition-all border border-gray-100"
                      >
                        <div className="flex items-start gap-3">
                          <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${test.color} flex items-center justify-center text-white`}>
                            <test.icon size={24} />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold text-gray-800">{test.name}</h4>
                            <p className="text-xs text-gray-500 mt-1">{test.description}</p>
                            <div className="flex items-center justify-between mt-2">
                              <span className="font-bold text-violet-600">${test.price}</span>
                              <button
                                onClick={() => handleAddToCart(test)}
                                disabled={selectedTests.find(t => t.id === test.id)}
                                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition cursor-pointer ${
                                  selectedTests.find(t => t.id === test.id)
                                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                    : 'bg-violet-600 text-white hover:bg-violet-700'
                                }`}
                              >
                                {selectedTests.find(t => t.id === test.id) ? 'Added' : 'Add to Cart'}
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Date & Time Selection */}
        {step === 2 && (
          <div className="w-4/5 mx-auto bg-gradient-to-br from-[#F4F2FF] to-[#E9E6FF] rounded-3xl p-6 shadow-[0_20px_40px_-15px_rgba(93,63,211,0.3)] border border-white/50 backdrop-blur-sm">

            {/* Selected Tests Summary */}
            <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 mb-4 shadow-sm">
              <h3 className="font-medium text-gray-700 mb-2">Selected Tests ({selectedTests.length})</h3>
              <div className="flex flex-wrap gap-2">
                {selectedTests.map(test => (
                  <span key={test.id} className="bg-violet-100 text-violet-700 px-3 py-1 rounded-full text-xs">
                    {test.name}
                  </span>
                ))}
              </div>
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

              {/* Dates Grid with Circle Shapes */}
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

                  {/* Confirm Button */}
                  {selectedTime && (
                    <button
                      onClick={handleDateTimeSelect}
                      className="w-full mt-6 py-4 rounded-xl text-white font-semibold
                      bg-gradient-to-r from-violet-600 to-indigo-600 shadow-[0_10px_20px_-8px_rgba(93,63,211,0.6)] hover:shadow-[0_15px_25px_-8px_rgba(93,63,211,0.7)] hover:scale-[1.02] transition-all duration-300 cursor-pointer"
                    >
                      Confirm Booking
                    </button>
                  )}
                </>
              )}
            </div>
          </div>
        )}

        {/* Step 3: Review & Pay */}
        {step === 3 && selectedDate && selectedTime && (
          <div className="w-4/5 mx-auto space-y-5">
            <h2 className="text-2xl font-bold bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
              Review & Pay
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Left Column - Booking Summary */}
              <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-[0_15px_30px_-10px_rgba(0,0,0,0.15),0_0_0_1px_rgba(255,255,255,0.8)_inset]">
                <h3 className="font-semibold text-gray-700 mb-4">Booking Summary</h3>
                
                {/* Date and Time */}
                <div className="bg-violet-50 rounded-xl p-3 mb-4">
                  <div className="flex items-center gap-2 text-sm">
                    <Calendar size={16} className="text-violet-600" />
                    <span className="font-medium">{selectedDate.month} {selectedDate.date}, {selectedTime}</span>
                  </div>
                </div>

                {/* Test List */}
                <div className="space-y-3 mb-4">
                  {selectedTests.map((test) => (
                    <div key={test.id} className="flex justify-between items-center text-sm">
                      <span className="text-gray-600">{test.name}</span>
                      <span className="font-medium">${test.price}</span>
                    </div>
                  ))}
                </div>

                {/* Total */}
                <div className="border-t pt-3">
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-gray-800">Total:</span>
                    <span className="font-bold text-2xl text-violet-600">${totalPrice}</span>
                  </div>
                </div>
              </div>

              {/* Right Column - Payment */}
              <div className="space-y-5">
                {/* Payment Methods */}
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
                  Pay ${totalPrice}
                </button>

                {/* Secure payment note */}
                <p className="text-xs text-gray-400 text-center flex items-center justify-center gap-1">
                  <Lock size={12} /> Secure payment powered by Razorpay
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Step 4: Booking Confirmed */}
        {step === 4 && selectedDate && selectedTime && (
          <div className="w-4/5 mx-auto bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-[0_30px_50px_-20px_rgba(0,0,0,0.3),0_0_0_1px_rgba(255,255,255,0.9)_inset]">

            {/* Success Icon */}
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

            {/* Details */}
            <div className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-6 shadow-[inset_0_2px_4px_rgba(255,255,255,0.8),0_8px_15px_-8px_rgba(0,0,0,0.2)] border border-gray-100 mb-8">
              
              {/* Tests */}
              <div className="mb-4 pb-4 border-b">
                <h3 className="font-medium text-gray-600 mb-2">Tests Booked:</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedTests.map(test => (
                    <span key={test.id} className="bg-violet-100 text-violet-700 px-3 py-1 rounded-full text-sm">
                      {test.name}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-7 h-7 bg-green-100 rounded-full flex items-center justify-center">
                    <CheckCircle size={16} className="text-green-600" />
                  </div>
                  <span className="text-gray-700">
                    {selectedDate.month} {selectedDate.date}, 2024
                  </span>
                </div>
                
                <div className="flex items-center gap-3">
                  <div className="w-7 h-7 bg-green-100 rounded-full flex items-center justify-center">
                    <Clock size={16} className="text-green-600" />
                  </div>
                  <span className="text-gray-700">{selectedTime}</span>
                </div>
                
                <div className="flex items-center gap-3">
                  <div className="w-7 h-7 bg-green-100 rounded-full flex items-center justify-center">
                    <CheckCircle size={16} className="text-green-600" />
                  </div>
                  <span className="text-gray-700">City Diagnostics Lab</span>
                </div>
              </div>
            </div>

            {/* Download Receipt Button */}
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

export default DiagnosticsServices;