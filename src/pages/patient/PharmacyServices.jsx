import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, Star, Calendar, Clock, ChevronRight, 
  CheckCircle, CreditCard, Download, X, Lock,
  Phone, MapPin, Award, Circle, ChevronLeft,
  ChevronDown, Printer, FileText, Image, Search,
  Pill, Package, Truck, Home, Plus, Minus,
  ShoppingCart, Trash2, CreditCard as CreditCardIcon,
  Wallet, Smartphone, Map, Clock3, Calendar as CalendarIcon
} from 'lucide-react';

// Mock data for medicines
const medicinesData = [
  {
    id: 1,
    name: 'Paracetamol 500mg',
    category: 'Pain Relief',
    price: 4.99,
    description: 'For fever and mild pain relief',
    manufacturer: 'Cipla',
    requiresPrescription: false,
    inStock: true,
    dosage: '1-2 tablets every 6 hours',
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
    icon: Pill,
    color: 'from-blue-500 to-blue-600'
  },
  {
    id: 2,
    name: 'Amoxicillin 250mg',
    category: 'Antibiotics',
    price: 8.99,
    description: 'Antibiotic for bacterial infections',
    manufacturer: 'Sun Pharma',
    requiresPrescription: true,
    inStock: true,
    dosage: 'As prescribed by doctor',
    image: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
    icon: Pill,
    color: 'from-purple-500 to-purple-600'
  },
  {
    id: 3,
    name: 'Vitamin C 1000mg',
    category: 'Supplements',
    price: 6.99,
    description: 'Immunity booster',
    manufacturer: 'Abbott',
    requiresPrescription: false,
    inStock: true,
    dosage: '1 tablet daily',
    image: 'https://images.unsplash.com/photo-1577174881658-0f30ed549adc?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
    icon: Pill,
    color: 'from-orange-500 to-orange-600'
  },
  {
    id: 4,
    name: 'Omeprazole 20mg',
    category: 'Gastric',
    price: 7.49,
    description: 'For acid reflux and heartburn',
    manufacturer: 'Dr. Reddy\'s',
    requiresPrescription: false,
    inStock: true,
    dosage: '1 capsule before meals',
    image: 'https://images.unsplash.com/photo-1550572017-edd951b55104?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
    icon: Pill,
    color: 'from-emerald-500 to-emerald-600'
  },
  {
    id: 5,
    name: 'Cetirizine 10mg',
    category: 'Allergy',
    price: 3.99,
    description: 'Antihistamine for allergies',
    manufacturer: 'GSK',
    requiresPrescription: false,
    inStock: true,
    dosage: '1 tablet at night',
    image: 'https://images.unsplash.com/photo-1631549916768-4119b2e5f926?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
    icon: Pill,
    color: 'from-cyan-500 to-cyan-600'
  },
  {
    id: 6,
    name: 'Metformin 500mg',
    category: 'Diabetes',
    price: 5.99,
    description: 'For blood sugar control',
    manufacturer: 'Lupin',
    requiresPrescription: true,
    inStock: true,
    dosage: 'As prescribed',
    image: 'https://images.unsplash.com/photo-1471864167314-e5cca7cfab8d?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
    icon: Pill,
    color: 'from-red-500 to-red-600'
  },
  {
    id: 7,
    name: 'Aspirin 75mg',
    category: 'Blood Thinner',
    price: 2.99,
    description: 'Prevents blood clots',
    manufacturer: 'Bayer',
    requiresPrescription: true,
    inStock: true,
    dosage: '1 tablet daily',
    image: 'https://images.unsplash.com/photo-1584017911766-451b3d0e8434?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
    icon: Pill,
    color: 'from-gray-500 to-gray-600'
  },
  {
    id: 8,
    name: 'Ibuprofen 400mg',
    category: 'Pain Relief',
    price: 5.49,
    description: 'Anti-inflammatory pain relief',
    manufacturer: 'Cipla',
    requiresPrescription: false,
    inStock: true,
    dosage: '1-2 tablets every 8 hours',
    image: 'https://images.unsplash.com/photo-1626287975986-c6b368c6a653?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80',
    icon: Pill,
    color: 'from-amber-500 to-amber-600'
  }
];

// Categories for filter
const categories = ['All Medicines', 'Pain Relief', 'Antibiotics', 'Supplements', 'Gastric', 'Allergy', 'Diabetes'];

// Delivery time slots
const deliverySlots = [
  { id: 1, time: 'Today, 2-4 PM', available: true },
  { id: 2, time: 'Today, 4-6 PM', available: true },
  { id: 3, time: 'Today, 6-8 PM', available: false },
  { id: 4, time: 'Tomorrow, 9-11 AM', available: true },
  { id: 5, time: 'Tomorrow, 11 AM-1 PM', available: true },
  { id: 6, time: 'Tomorrow, 2-4 PM', available: true },
];

const PharmacyServices = () => {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState('All Medicines');
  const [cart, setCart] = useState([]);
  const [step, setStep] = useState(1); // 1: Medicine list, 2: Address & Delivery, 3: Payment, 4: Confirmed
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [showDownloadMenu, setShowDownloadMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showCart, setShowCart] = useState(false);
  const [selectedDeliverySlot, setSelectedDeliverySlot] = useState(null);
  const [deliveryDate, setDeliveryDate] = useState(null);
  
  // Address form state
  const [address, setAddress] = useState({
    fullName: 'John Doe',
    phone: '+91 9876543210',
    addressLine1: '123, Green Park Extension',
    addressLine2: 'Near Metro Station',
    city: 'New Delhi',
    state: 'Delhi',
    pincode: '110016',
    landmark: 'Opposite Apollo Hospital'
  });
  
  const [showAddressForm, setShowAddressForm] = useState(false);

  // Calculate cart totals
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const deliveryCharge = subtotal > 50 ? 0 : 5.99;
  const tax = subtotal * 0.05; // 5% tax
  const total = subtotal + deliveryCharge + tax;

  // Handle quantity changes
  const updateQuantity = (medicineId, change) => {
    setCart(prevCart => 
      prevCart.map(item => {
        if (item.id === medicineId) {
          const newQuantity = Math.max(1, item.quantity + change);
          return { ...item, quantity: newQuantity };
        }
        return item;
      })
    );
  };

  const handleAddToCart = (medicine) => {
    const existingItem = cart.find(item => item.id === medicine.id);
    if (existingItem) {
      updateQuantity(medicine.id, 1);
    } else {
      setCart([...cart, { ...medicine, quantity: 1 }]);
    }
  };

  const handleRemoveFromCart = (medicineId) => {
    setCart(cart.filter(item => item.id !== medicineId));
  };

  const handleProceedToAddress = () => {
    if (cart.length > 0) {
      setStep(2);
    }
  };

  const handleProceedToPayment = () => {
    if (address && selectedDeliverySlot) {
      setStep(3);
    }
  };

  const handlePayment = () => {
    setStep(4);
    // Set delivery date (today + random days for delivery)
    const date = new Date();
    date.setDate(date.getDate() + (paymentMethod === 'cod' ? 2 : 1));
    setDeliveryDate(date);
  };

  const handleConfirm = () => {
    navigate('/patient-dashboard');
  };

  const handleDownloadReceipt = (format) => {
    setShowDownloadMenu(false);
    alert(`Receipt downloaded as ${format.toUpperCase()}`);
  };

  // Filter medicines based on search and category
  const filteredMedicines = medicinesData.filter(medicine => {
    const matchesSearch = medicine.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         medicine.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         medicine.manufacturer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All Medicines' || medicine.category === selectedCategory;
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
    @keyframes pulse {
      0%, 100% { opacity: 0.3; }
      50% { opacity: 0.6; }
    }
    .animate-pulse-slow {
      animation: pulse 2s ease-in-out infinite;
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
              {step === 1 && 'Pharmacy Store'}
              {step === 2 && 'Delivery Address'}
              {step === 3 && 'Payment'}
              {step === 4 && 'Order Confirmed'}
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
        {/* Step 1: Medicine List */}
        {step === 1 && (
          <div className="w-4/5 mx-auto">
            {/* Header with Cart */}
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold bg-gradient-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
                Order Medicines
              </h2>
              {cart.length > 0 && (
                <button
                  onClick={() => setShowCart(!showCart)}
                  className="relative bg-white px-4 py-2 rounded-full shadow-md hover:shadow-lg transition cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <ShoppingCart size={18} className="text-violet-600" />
                    <span className="bg-violet-600 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm">
                      {cart.reduce((sum, item) => sum + item.quantity, 0)}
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
                      placeholder="Search medicines..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 rounded-xl border-0 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-violet-400 text-sm shadow-inner"
                    />
                  </div>

                  {/* Categories */}
                  <h3 className="font-semibold text-gray-700 mb-3">Categories</h3>
                  <div className="space-y-2 max-h-60 overflow-y-auto custom-scrollbar">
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

                  {/* Prescription Note */}
                  <div className="mt-6 p-3 bg-amber-50 rounded-lg border border-amber-200">
                    <p className="text-xs text-amber-700">
                      <span className="font-semibold">⚠️ Prescription required</span> for antibiotics and certain medicines. Upload prescription at checkout.
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Column - Medicine Grid */}
              <div className="lg:col-span-2">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredMedicines.map((medicine) => {
                    const cartItem = cart.find(item => item.id === medicine.id);
                    
                    return (
                      <div
                        key={medicine.id}
                        className="bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition-all border border-gray-100"
                      >
                        <div className="flex items-start gap-3">
                          <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${medicine.color} flex items-center justify-center text-white flex-shrink-0`}>
                            <medicine.icon size={28} />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-start justify-between">
                              <div>
                                <h4 className="font-semibold text-gray-800">{medicine.name}</h4>
                                <p className="text-xs text-gray-500">{medicine.manufacturer}</p>
                              </div>
                              {medicine.requiresPrescription && (
                                <span className="text-[10px] bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full">
                                  Rx
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-gray-500 mt-1 line-clamp-2">{medicine.description}</p>
                            
                            <div className="flex items-center justify-between mt-3">
                              <div>
                                <span className="font-bold text-violet-600">${medicine.price.toFixed(2)}</span>
                                <span className="text-xs text-gray-400 ml-1">per strip</span>
                              </div>
                              
                              {cartItem ? (
                                <div className="flex items-center gap-2">
                                  <button
                                    onClick={() => updateQuantity(medicine.id, -1)}
                                    className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center hover:bg-gray-200 transition cursor-pointer"
                                  >
                                    <Minus size={14} />
                                  </button>
                                  <span className="w-6 text-center font-medium">{cartItem.quantity}</span>
                                  <button
                                    onClick={() => updateQuantity(medicine.id, 1)}
                                    className="w-7 h-7 rounded-full bg-violet-600 text-white flex items-center justify-center hover:bg-violet-700 transition cursor-pointer"
                                  >
                                    <Plus size={14} />
                                  </button>
                                </div>
                              ) : (
                                <button
                                  onClick={() => handleAddToCart(medicine)}
                                  className="px-3 py-1.5 bg-violet-600 text-white rounded-lg text-xs font-medium hover:bg-violet-700 transition cursor-pointer"
                                >
                                  Add
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Cart Drawer */}
            {showCart && cart.length > 0 && (
              <div className="fixed bottom-0 left-0 right-0 bg-white shadow-2xl border-t border-gray-200 p-4 z-20">
                <div className="max-w-7xl mx-auto">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-semibold text-gray-800 flex items-center gap-2">
                      <ShoppingCart size={18} className="text-violet-600" />
                      Your Cart ({cart.reduce((sum, item) => sum + item.quantity, 0)} items)
                    </h3>
                    <button
                      onClick={() => setShowCart(false)}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      <X size={18} />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Cart Items */}
                    <div className="md:col-span-2 max-h-40 overflow-y-auto custom-scrollbar">
                      {cart.map(item => (
                        <div key={item.id} className="flex items-center justify-between py-2 border-b">
                          <div className="flex items-center gap-3">
                            <span className="text-sm font-medium text-gray-800">{item.name}</span>
                            <span className="text-xs text-gray-500">x{item.quantity}</span>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="text-sm font-semibold text-violet-600">
                              ${(item.price * item.quantity).toFixed(2)}
                            </span>
                            <button
                              onClick={() => handleRemoveFromCart(item.id)}
                              className="text-red-500 hover:text-red-700"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Cart Summary */}
                    <div className="bg-gray-50 rounded-xl p-4">
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Subtotal:</span>
                          <span className="font-medium">${subtotal.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Delivery:</span>
                          <span className="font-medium">
                            {deliveryCharge === 0 ? 'Free' : `$${deliveryCharge.toFixed(2)}`}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Tax (5%):</span>
                          <span className="font-medium">${tax.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between font-semibold text-lg pt-2 border-t">
                          <span>Total:</span>
                          <span className="text-violet-600">${total.toFixed(2)}</span>
                        </div>
                      </div>

                      <button
                        onClick={handleProceedToAddress}
                        className="w-full mt-4 bg-gradient-to-r from-violet-600 to-indigo-600 text-white py-3 rounded-lg font-medium shadow-md hover:shadow-lg transition cursor-pointer"
                      >
                        Proceed to Checkout
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Step 2: Address & Delivery */}
        {step === 2 && (
          <div className="w-4/5 mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Left Column - Address */}
              <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-[0_15px_30px_-10px_rgba(0,0,0,0.15)]">
                <h3 className="font-semibold text-gray-700 mb-4 flex items-center gap-2">
                  <Home size={18} className="text-violet-600" />
                  Delivery Address
                </h3>

                {!showAddressForm ? (
                  <div className="space-y-3">
                    <div className="bg-gray-50 rounded-xl p-4">
                      <p className="font-medium text-gray-800">{address.fullName}</p>
                      <p className="text-sm text-gray-600 mt-1">{address.phone}</p>
                      <p className="text-sm text-gray-600 mt-2">
                        {address.addressLine1}<br />
                        {address.addressLine2}<br />
                        {address.city}, {address.state} - {address.pincode}
                      </p>
                      {address.landmark && (
                        <p className="text-xs text-gray-500 mt-2">Landmark: {address.landmark}</p>
                      )}
                    </div>
                    <button
                      onClick={() => setShowAddressForm(true)}
                      className="text-violet-600 text-sm hover:text-violet-700 flex items-center gap-1 cursor-pointer"
                    >
                      <Plus size={14} /> Change Address
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <input
                      type="text"
                      placeholder="Full Name"
                      value={address.fullName}
                      onChange={(e) => setAddress({...address, fullName: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl border-0 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-violet-400 text-sm"
                    />
                    <input
                      type="tel"
                      placeholder="Phone Number"
                      value={address.phone}
                      onChange={(e) => setAddress({...address, phone: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl border-0 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-violet-400 text-sm"
                    />
                    <input
                      type="text"
                      placeholder="Address Line 1"
                      value={address.addressLine1}
                      onChange={(e) => setAddress({...address, addressLine1: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl border-0 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-violet-400 text-sm"
                    />
                    <input
                      type="text"
                      placeholder="Address Line 2 (Optional)"
                      value={address.addressLine2}
                      onChange={(e) => setAddress({...address, addressLine2: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl border-0 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-violet-400 text-sm"
                    />
                    <div className="grid grid-cols-2 gap-3">
                      <input
                        type="text"
                        placeholder="City"
                        value={address.city}
                        onChange={(e) => setAddress({...address, city: e.target.value})}
                        className="px-4 py-3 rounded-xl border-0 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-violet-400 text-sm"
                      />
                      <input
                        type="text"
                        placeholder="State"
                        value={address.state}
                        onChange={(e) => setAddress({...address, state: e.target.value})}
                        className="px-4 py-3 rounded-xl border-0 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-violet-400 text-sm"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <input
                        type="text"
                        placeholder="Pincode"
                        value={address.pincode}
                        onChange={(e) => setAddress({...address, pincode: e.target.value})}
                        className="px-4 py-3 rounded-xl border-0 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-violet-400 text-sm"
                      />
                      <input
                        type="text"
                        placeholder="Landmark (Optional)"
                        value={address.landmark}
                        onChange={(e) => setAddress({...address, landmark: e.target.value})}
                        className="px-4 py-3 rounded-xl border-0 bg-gray-50 focus:outline-none focus:ring-2 focus:ring-violet-400 text-sm"
                      />
                    </div>
                    <button
                      onClick={() => setShowAddressForm(false)}
                      className="w-full bg-violet-600 text-white py-3 rounded-xl font-medium hover:bg-violet-700 transition cursor-pointer"
                    >
                      Save Address
                    </button>
                  </div>
                )}

                {/* Delivery Instructions */}
                <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                  <p className="text-xs text-blue-700 flex items-center gap-1">
                    <Truck size={14} /> Free delivery on orders above $50
                  </p>
                </div>
              </div>

              {/* Right Column - Delivery Slot */}
              <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-[0_15px_30px_-10px_rgba(0,0,0,0.15)]">
                <h3 className="font-semibold text-gray-700 mb-4 flex items-center gap-2">
                  <Clock3 size={18} className="text-violet-600" />
                  Select Delivery Slot
                </h3>

                <div className="space-y-3">
                  {deliverySlots.map((slot) => (
                    <button
                      key={slot.id}
                      onClick={() => slot.available && setSelectedDeliverySlot(slot)}
                      disabled={!slot.available}
                      className={`w-full p-4 rounded-xl border-2 text-left transition cursor-pointer ${
                        selectedDeliverySlot?.id === slot.id
                          ? 'border-violet-600 bg-violet-50'
                          : slot.available
                          ? 'border-gray-200 hover:border-violet-300 hover:bg-gray-50'
                          : 'border-gray-200 bg-gray-100 opacity-50 cursor-not-allowed'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <Clock size={18} className={slot.available ? 'text-violet-600' : 'text-gray-400'} />
                        <div>
                          <p className="font-medium text-gray-800">{slot.time}</p>
                          <p className="text-xs text-gray-500">
                            {slot.available ? 'Available' : 'Not Available'}
                          </p>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>

                {/* Order Summary */}
                <div className="mt-6 pt-4 border-t">
                  <h4 className="font-medium text-gray-700 mb-2">Order Summary</h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Items ({cart.reduce((sum, item) => sum + item.quantity, 0)}):</span>
                      <span className="font-medium">${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Delivery:</span>
                      <span className="font-medium">
                        {deliveryCharge === 0 ? 'Free' : `$${deliveryCharge.toFixed(2)}`}
                      </span>
                    </div>
                    <div className="flex justify-between font-semibold text-base pt-2">
                      <span>Total:</span>
                      <span className="text-violet-600">${total.toFixed(2)}</span>
                    </div>
                  </div>
                </div>

                {/* Continue Button */}
                {selectedDeliverySlot && (
                  <button
                    onClick={handleProceedToPayment}
                    className="w-full mt-4 bg-gradient-to-r from-violet-600 to-indigo-600 text-white py-4 rounded-xl font-medium shadow-lg hover:shadow-xl transition cursor-pointer"
                  >
                    Continue to Payment
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Payment */}
        {step === 3 && (
          <div className="w-4/5 mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Left Column - Order Summary */}
              <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-[0_15px_30px_-10px_rgba(0,0,0,0.15)]">
                <h3 className="font-semibold text-gray-700 mb-4">Order Summary</h3>
                
                <div className="space-y-3 mb-4 max-h-60 overflow-y-auto custom-scrollbar">
                  {cart.map(item => (
                    <div key={item.id} className="flex justify-between items-center text-sm">
                      <div>
                        <span className="font-medium text-gray-800">{item.name}</span>
                        <span className="text-xs text-gray-500 ml-2">x{item.quantity}</span>
                      </div>
                      <span className="font-medium">${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>

                <div className="border-t pt-3 space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Subtotal:</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Delivery:</span>
                    <span>{deliveryCharge === 0 ? 'Free' : `$${deliveryCharge.toFixed(2)}`}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Tax (5%):</span>
                    <span>${tax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between font-semibold text-lg pt-2">
                    <span>Total:</span>
                    <span className="text-violet-600">${total.toFixed(2)}</span>
                  </div>
                </div>

                {/* Delivery Details */}
                <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                  <p className="text-sm font-medium text-gray-700 flex items-center gap-2">
                    <Truck size={16} className="text-violet-600" />
                    Delivery: {selectedDeliverySlot?.time}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    To: {address.addressLine1}, {address.city}
                  </p>
                </div>
              </div>

              {/* Right Column - Payment Methods */}
              <div className="space-y-4">
                <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-[0_15px_30px_-10px_rgba(0,0,0,0.15)]">
                  <h3 className="font-semibold text-gray-700 mb-4">Payment Method</h3>
                  
                  {/* Cash on Delivery */}
                  <button
                    onClick={() => setPaymentMethod('cod')}
                    className={`w-full p-4 rounded-xl border-2 mb-3 text-left transition cursor-pointer ${
                      paymentMethod === 'cod'
                        ? 'border-violet-600 bg-violet-50'
                        : 'border-gray-200 hover:border-violet-300 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Wallet size={20} className={paymentMethod === 'cod' ? 'text-violet-600' : 'text-gray-400'} />
                      <div>
                        <p className="font-medium text-gray-800">Cash on Delivery</p>
                        <p className="text-xs text-gray-500">Pay when you receive</p>
                      </div>
                    </div>
                  </button>

                  {/* UPI */}
                  <button
                    onClick={() => setPaymentMethod('upi')}
                    className={`w-full p-4 rounded-xl border-2 mb-3 text-left transition cursor-pointer ${
                      paymentMethod === 'upi'
                        ? 'border-violet-600 bg-violet-50'
                        : 'border-gray-200 hover:border-violet-300 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Smartphone size={20} className={paymentMethod === 'upi' ? 'text-violet-600' : 'text-gray-400'} />
                      <div>
                        <p className="font-medium text-gray-800">UPI</p>
                        <p className="text-xs text-gray-500">Google Pay, PhonePe, Paytm</p>
                      </div>
                    </div>
                  </button>

                  {/* Card */}
                  <button
                    onClick={() => setPaymentMethod('card')}
                    className={`w-full p-4 rounded-xl border-2 text-left transition cursor-pointer ${
                      paymentMethod === 'card'
                        ? 'border-violet-600 bg-violet-50'
                        : 'border-gray-200 hover:border-violet-300 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <CreditCardIcon size={20} className={paymentMethod === 'card' ? 'text-violet-600' : 'text-gray-400'} />
                      <div>
                        <p className="font-medium text-gray-800">Credit/Debit Card</p>
                        <p className="text-xs text-gray-500">Visa, MasterCard, RuPay</p>
                      </div>
                    </div>
                  </button>

                  {/* Secure Payment Note */}
                  <div className="mt-4 p-3 bg-green-50 rounded-lg flex items-center gap-2">
                    <Lock size={14} className="text-green-600" />
                    <p className="text-xs text-green-700">Your payment info is secure and encrypted</p>
                  </div>
                </div>

                {/* Pay Button */}
                <button
                  onClick={handlePayment}
                  className="w-full bg-gradient-to-r from-violet-600 to-indigo-600 text-white py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all duration-300 cursor-pointer"
                >
                  {paymentMethod === 'cod' ? 'Place Order' : `Pay $${total.toFixed(2)}`}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Step 4: Order Confirmed */}
        {step === 4 && deliveryDate && (
          <div className="w-4/5 mx-auto bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-[0_30px_50px_-20px_rgba(0,0,0,0.3),0_0_0_1px_rgba(255,255,255,0.9)_inset]">

            {/* Success Icon */}
            <div className="relative mb-6">
              <div className="absolute inset-0 bg-green-400 rounded-full blur-xl opacity-30 animate-pulse-slow"></div>
              <div className="w-24 h-24 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center mx-auto shadow-[0_10px_20px_-5px_rgba(34,197,94,0.5)]">
                <CheckCircle size={48} className="text-white" />
              </div>
            </div>

            <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">
              Order Confirmed!
            </h2>

            <p className="text-center text-gray-500 mb-8 bg-gray-100 py-2 px-6 rounded-full w-fit mx-auto shadow-inner">
              Order ID: #{Math.floor(Math.random()*9000+1000)}
            </p>

            {/* Delivery Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              {/* Delivery Date */}
              <div className="bg-gradient-to-br from-violet-50 to-indigo-50 rounded-xl p-6 text-center border border-violet-100">
                <Truck size={32} className="mx-auto text-violet-600 mb-2" />
                <p className="text-sm text-gray-600">Estimated Delivery</p>
                <p className="text-xl font-bold text-violet-600">
                  {deliveryDate.toLocaleDateString('en-US', { 
                    weekday: 'short', 
                    month: 'short', 
                    day: 'numeric' 
                  })}
                </p>
                <p className="text-xs text-gray-500 mt-1">{selectedDeliverySlot?.time}</p>
              </div>

              {/* Payment Method */}
              <div className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-6 text-center border border-gray-100">
                {paymentMethod === 'cod' ? (
                  <Wallet size={32} className="mx-auto text-gray-600 mb-2" />
                ) : paymentMethod === 'upi' ? (
                  <Smartphone size={32} className="mx-auto text-gray-600 mb-2" />
                ) : (
                  <CreditCardIcon size={32} className="mx-auto text-gray-600 mb-2" />
                )}
                <p className="text-sm text-gray-600">Payment Method</p>
                <p className="text-lg font-semibold text-gray-800">
                  {paymentMethod === 'cod' ? 'Cash on Delivery' : 
                   paymentMethod === 'upi' ? 'UPI' : 'Card'}
                </p>
              </div>
            </div>

            {/* Order Details with Checkmarks */}
            <div className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-6 shadow-[inset_0_2px_4px_rgba(255,255,255,0.8),0_8px_15px_-8px_rgba(0,0,0,0.2)] border border-gray-100 mb-8">
              
              {/* Items */}
              <div className="mb-4 pb-4 border-b">
                <h3 className="font-medium text-gray-600 mb-2">Items Ordered:</h3>
                <div className="space-y-2">
                  {cart.map(item => (
                    <div key={item.id} className="flex justify-between text-sm">
                      <span className="text-gray-700">{item.name} x{item.quantity}</span>
                      <span className="font-medium">${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-7 h-7 bg-green-100 rounded-full flex items-center justify-center">
                    <CheckCircle size={16} className="text-green-600" />
                  </div>
                  <span className="text-gray-700">
                    Delivery: {deliveryDate.toLocaleDateString('en-US', { 
                      month: 'short', 
                      day: 'numeric',
                      year: 'numeric'
                    })} • {selectedDeliverySlot?.time}
                  </span>
                </div>
                
                <div className="flex items-center gap-3">
                  <div className="w-7 h-7 bg-green-100 rounded-full flex items-center justify-center">
                    <MapPin size={16} className="text-green-600" />
                  </div>
                  <span className="text-gray-700">
                    {address.addressLine1}, {address.city} - {address.pincode}
                  </span>
                </div>
                
                <div className="flex items-center gap-3">
                  <div className="w-7 h-7 bg-green-100 rounded-full flex items-center justify-center">
                    <Package size={16} className="text-green-600" />
                  </div>
                  <span className="text-gray-700">
                    Total Paid: ${total.toFixed(2)}
                  </span>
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

            {/* Track Order Button */}
            <button
              onClick={handleConfirm}
              className="w-full bg-gradient-to-r from-violet-600 to-indigo-600 text-white py-4 rounded-xl font-semibold hover:from-violet-700 hover:to-indigo-700 transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2 cursor-pointer text-lg mb-3"
            >
              <Truck size={20} />
              Track Order
            </button>

            {/* Back to Dashboard */}
            <button
              onClick={handleConfirm}
              className="w-full bg-gray-100 text-gray-700 py-3 rounded-xl font-medium hover:bg-gray-200 transition cursor-pointer"
            >
              Back to Dashboard
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default PharmacyServices;