// src/pages/LandingPage.jsx
import React, { useRef, useEffect, useState } from "react";
import {
  LayoutDashboard,
  Home,
  CalendarCheck,
  Microscope,
  Phone,
  ClipboardCheck,
  User,
  Info,
  Image,
  Users,
  TestTube,
  ArrowRight,
  Mail,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Send,
  MapPin,
  QrCode,
  PhoneCall,
  Heart,
  ChevronLeft,
  ChevronRight,
  Star,
  Quote,
  Award,
  Stethoscope,
  Clock,
  ThumbsUp,
} from "lucide-react";
import { Link } from 'react-router-dom';
import banner from '../assets/banner.png';
import logo from '../assets/logo.png';
import doc1 from '../assets/doc1.jpg';
import doc2 from '../assets/doc2.jpg';
import doc3 from '../assets/doc3.jpg';
import doc4 from '../assets/doc4.jpg';
import doc5 from '../assets/doc5.jpg';
import doc6 from '../assets/doc6.jpg';
import doc7 from '../assets/doc7.jpg';
import doc8 from '../assets/doc8.jpg';

import hos2 from '../assets/hos2.jpg';

const features = [
  { icon: LayoutDashboard, title: "Admin Dashboards", desc: "Super & Client Admin" },
  { icon: Home, title: "Patient Home Page", desc: "Nursing Home Portal" },
  { icon: CalendarCheck, title: "Doctor Booking", desc: "Book an Appointment" },
  { icon: Microscope, title: "Diagnostics Booking", desc: "Lab Tests & Screens" },
  { icon: Phone, title: "Login / Register", desc: "WhatsApp OTP Login" },
  { icon: ClipboardCheck, title: "Booking Confirmation", desc: "Booking Success" },
  { icon: User, title: "Patient Dashboard", desc: "Appointments & History" },
  { icon: Info, title: "About Us & Contact", desc: "Info & Emergency" },
  { icon: Image, title: "Facilities Gallery", desc: "Image Showcase" },
  { icon: Users, title: "All Doctors", desc: "Doctors Directory" },
  { icon: TestTube, title: "All Tests", desc: "Diagnostics Catalog" },
];

const doctors = [
  { id: 1, name: "Dr. Sarah Johnson", specialty: "Cardiologist", experience: "15+ years", rating: 4.9, patients: "5.2k+", image: doc1 },
  { id: 2, name: "Dr. Michael Chen", specialty: "Neurologist", experience: "12+ years", rating: 4.8, patients: "4.8k+", image: doc2 },
  { id: 3, name: "Dr. Emily Rodriguez", specialty: "Pediatrician", experience: "10+ years", rating: 4.9, patients: "6.1k+", image: doc3 },
  { id: 4, name: "Dr. James Wilson", specialty: "Orthopedic", experience: "18+ years", rating: 4.7, patients: "7.3k+", image: doc4 },
  { id: 5, name: "Dr. Priya Patel", specialty: "Dermatologist", experience: "8+ years", rating: 4.8, patients: "4.2k+", image: doc5 },
  { id: 6, name: "Dr. Robert Kim", specialty: "Ophthalmologist", experience: "14+ years", rating: 4.9, patients: "5.7k+", image: doc6 },
  { id: 7, name: "Dr. Lisa Thompson", specialty: "Gynecologist", experience: "16+ years", rating: 4.9, patients: "8.1k+", image: doc7 },
  { id: 8, name: "Dr. David Garcia", specialty: "Pulmonologist", experience: "11+ years", rating: 4.7, patients: "3.9k+", image: doc8 },
];

// Mock data for facilities
const facilities = [
  { id: 1, title: "Modern Operation Theatre", category: "Surgery", image: "https://images.unsplash.com/photo-1666214280557-f1b5022eb634?w=400&h=300&fit=crop" },
  { id: 2, title: "Advanced ICU Unit", category: "Critical Care", image: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=400&h=300&fit=crop" },
  { id: 3, title: "Digital X-Ray Lab", category: "Radiology", image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=400&h=300&fit=crop" },
  { id: 4, title: "Private Patient Rooms", category: "Comfort Care", image: hos2},
  { id: 5, title: "Pharmacy & Medicine", category: "24/7 Services", image: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=400&h=300&fit=crop" },
  { id: 6, title: "Rehabilitation Center", category: "Physiotherapy", image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=400&h=300&fit=crop" },
];

// Mock data for reviews
const reviews = [
  { id: 1, name: "John Smith", rating: 5, comment: "Excellent care and professional staff. The doctors are very knowledgeable and caring.", date: "2 days ago", avatar: "https://randomuser.me/api/portraits/men/11.jpg", role: "Patient" },
  { id: 2, name: "Mary Johnson", rating: 5, comment: "Best healthcare facility in town. Clean environment and state-of-the-art equipment.", date: "1 week ago", avatar: "https://randomuser.me/api/portraits/women/12.jpg", role: "Family Member" },
  { id: 3, name: "Robert Williams", rating: 4, comment: "Quick appointment booking and minimal waiting time. Highly recommended!", date: "3 days ago", avatar: "https://randomuser.me/api/portraits/men/13.jpg", role: "Patient" },
  { id: 4, name: "Sarah Brown", rating: 5, comment: "The nursing staff is amazing. They made my recovery very comfortable.", date: "5 days ago", avatar: "https://randomuser.me/api/portraits/women/14.jpg", role: "Patient" },
];

const LandingPage = () => {
  const doctorsSliderRef = useRef(null);
  const [currentDoctorIndex, setCurrentDoctorIndex] = useState(0);

  // Auto-slide doctors every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      if (doctorsSliderRef.current) {
        const maxScroll = doctorsSliderRef.current.scrollWidth - doctorsSliderRef.current.clientWidth;
        const newPosition = (currentDoctorIndex + 1) * 320; // 320px approx card width
        if (newPosition <= maxScroll) {
          doctorsSliderRef.current.scrollTo({ left: newPosition, behavior: 'smooth' });
          setCurrentDoctorIndex(currentDoctorIndex + 1);
        } else {
          doctorsSliderRef.current.scrollTo({ left: 0, behavior: 'smooth' });
          setCurrentDoctorIndex(0);
        }
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [currentDoctorIndex]);

  const scrollDoctors = (direction) => {
    if (doctorsSliderRef.current) {
      const scrollAmount = direction === 'left' ? -320 : 320;
      doctorsSliderRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
      
      // Update current index
      const newIndex = direction === 'left' 
        ? Math.max(0, currentDoctorIndex - 1)
        : Math.min(doctors.length - 1, currentDoctorIndex + 1);
      setCurrentDoctorIndex(newIndex);
    }
  };

  return (
    <div className="min-h-screen bg-[#F6F7FF]">

      {/* NAVBAR */}
      <nav className="flex flex-col md:flex-row justify-between items-center px-4 sm:px-6 md:px-16 py-3 bg-white shadow-sm sticky top-0 z-50 gap-4 md:gap-0">
        <div className="flex items-center gap-2">
          <img
            src={logo}
            className="h-8 scale-200 w-auto object-contain relative z-10"
            alt="Hospitally logo"
          /> 
          <span className="font-bold text-xl sm:text-2xl leading-none bg-gradient-to-r from-violet-600 to-violet-800 bg-clip-text text-transparent">
            Hospitally
          </span>
        </div>

        <div className="flex flex-wrap justify-center gap-4 sm:gap-6 md:gap-10 text-gray-600 font-medium">
          <a href="/" className="text-violet-600 border-b-2 border-violet-600 pb-1">Home</a>
          <a href="#features" className="text-gray-600 hover:text-violet-600 transition">Features</a>
          <a href="#doctors" className="text-gray-600 hover:text-violet-600 transition">Doctors</a>
          <a href="#facilities" className="text-gray-600 hover:text-violet-600 transition">Facilities</a>
          <a href="#reviews" className="text-gray-600 hover:text-violet-600 transition">Reviews</a>
          <a href="#contact" className="text-gray-600 hover:text-violet-600 transition">Contact</a>
        </div>

        <div className="flex gap-4 items-center">
  <Link to="/login">
    <button className="bg-gradient-to-r from-violet-500 to-violet-700 text-white px-4 sm:px-5 py-2 rounded-lg font-medium shadow-md hover:from-violet-600 hover:to-violet-800 transition shadow-lg">
      Login
    </button>
  </Link>
</div>
      </nav>

      {/* HERO */}
      <section className="text-center pt-0 pb-8 relative px-4 sm:px-6">

        {/* soft oval background */}
        <div
          className="absolute left-1/2 -translate-x-1/2 top-0 w-[90%] sm:w-[750px] h-[200px] sm:h-[300px] rounded-full blur-3xl opacity-30"
          style={{
            background:
              "radial-gradient(circle at center, #A18BFF 0%, #F6F7FF 70%)",
          }}
        />

        {/* banner image */}
        <img
          src={banner}
          className="w-[80%] rounded-[800px] sm:w-[400px] md:w-[500px] mx-auto relative z-10"
          alt="Healthcare banner"
        />

        <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 -mt-4 sm:-mt-6 md:-mt-12 px-4">
          Complete Healthcare <span className="text-primary">Management & Booking</span> Platform
        </h1>

        <p className="text-sm sm:text-base text-gray-500 mt-3 px-4">
          Streamline operations, appointments, and diagnostics with our all-in-one solution.
        </p>

        <button className="bg-gradient-to-r from-violet-500 to-violet-700 mt-6 text-white px-5 sm:px-6 py-2 sm:py-3 rounded-xl shadow-lg flex items-center gap-2 mx-auto hover:scale-105 transition text-sm sm:text-base">
          Get Started <ArrowRight size={16} />
        </button>
      </section>

      {/* FEATURES GRID - ALL WITH VIOLET HIGHLIGHT BORDER */}
      <section id="features" className="px-4 sm:px-6 md:px-16 pb-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">

          {features.map((item, i) => {
            const Icon = item.icon;
            
            return (
              <div
                key={i}
                className="bg-white rounded-2xl p-3 sm:p-4 shadow-[0_10px_30px_rgba(108,77,255,0.18)] 
                  hover:-translate-y-1 transition cursor-pointer relative
                  ring-1 ring-violet-200 hover:ring-2 hover:ring-violet-400"
              >
                
                <div className="flex items-center gap-3 sm:gap-4">
                  {/* icon box */}
                  <div className="bg-gradient-to-r from-violet-500 to-violet-600 p-2 sm:p-3 rounded-xl text-white shadow-md flex-shrink-0">
                    <Icon size={20} />
                  </div>

                  <div>
                    <h3 className="font-semibold text-gray-800 text-sm sm:text-base">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-violet-600 font-medium">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}

        </div>
      </section>

      {/* ABOUT US SECTION */}
      <section id="about" className="px-4 sm:px-6 md:px-16 py-8 sm:py-12 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-6 sm:mb-8">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800">About <span className="text-violet-600">Us</span></h2>
            <div className="w-16 sm:w-24 h-1 bg-gradient-to-r from-violet-400 to-violet-600 mx-auto mt-4 rounded-full"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 md:gap-12 items-center">
            <div>
              <h3 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-3 sm:mb-4">Revolutionizing Healthcare Management</h3>
              <p className="text-sm sm:text-base text-gray-600 mb-3 sm:mb-4">
                Hospitally is a complete healthcare management platform designed to streamline operations, 
                appointments, and diagnostics for nursing homes and healthcare facilities.
              </p>
              <p className="text-sm sm:text-base text-gray-600 mb-4 sm:mb-6">
                Our all-in-one solution provides white-labeled websites, WhatsApp-first communication, 
                and QR-based payments, helping you digitize operations in just 24 hours.
              </p>
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4 text-violet-600">
                <div className="flex items-center gap-2">
                  <Heart className="w-4 h-4 sm:w-5 sm:h-5 fill-violet-600" />
                  <span className="text-sm sm:text-base text-gray-700">50+ Nursing Homes</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span className="text-sm sm:text-base text-gray-700">10k+ Patients</span>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-r from-violet-50 to-purple-50 p-3 sm:p-4 rounded-3xl">
              <img src={banner} alt="About Us" className="rounded-2xl shadow-lg" />
            </div>
          </div>
        </div>
      </section>

      {/* DOCTORS SLIDER SECTION */}
      <section id="doctors" className="px-4 sm:px-6 md:px-16 py-8 sm:py-12 bg-gradient-to-b from-[#F6F7FF] to-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-6 sm:mb-8">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800">Our <span className="text-violet-600">Specialists</span></h2>
            <div className="w-16 sm:w-24 h-1 bg-gradient-to-r from-violet-400 to-violet-600 mx-auto mt-4 rounded-full"></div>
            <p className="text-sm sm:text-base text-gray-600 mt-4 max-w-2xl mx-auto">
              Experienced doctors dedicated to providing the best healthcare
            </p>
          </div>

          <div className="relative">
            {/* Slider Controls */}
            <button 
              onClick={() => scrollDoctors('left')}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white/90 hover:bg-white text-violet-600 p-2 sm:p-3 rounded-full shadow-lg hover:shadow-xl transition-all -ml-3 sm:-ml-4 border border-violet-200"
            >
              <ChevronLeft size={20} />
            </button>
            <button 
              onClick={() => scrollDoctors('right')}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white/90 hover:bg-white text-violet-600 p-2 sm:p-3 rounded-full shadow-lg hover:shadow-xl transition-all -mr-3 sm:-mr-4 border border-violet-200"
            >
              <ChevronRight size={20} />
            </button>

            {/* Doctors Slider */}
            <div 
              ref={doctorsSliderRef}
              className="flex overflow-x-auto scrollbar-hide gap-4 sm:gap-6 pb-4 scroll-smooth"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {doctors.map((doctor) => (
                <div 
                  key={doctor.id}
                  className="flex-none w-[260px] sm:w-[280px] md:w-[300px] bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 border border-gray-100"
                >
                  <div className="relative h-40 sm:h-44 md:h-48 overflow-hidden">
                    <img 
                      src={doctor.image} 
                      alt={doctor.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full shadow-sm flex items-center gap-1">
                      <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                      <span className="text-xs font-semibold">{doctor.rating}</span>
                    </div>
                  </div>
                  <div className="p-3 sm:p-4">
                    <h3 className="font-bold text-gray-800 text-base sm:text-lg">{doctor.name}</h3>
                    <p className="text-sm text-violet-600 font-medium mt-1">{doctor.specialty}</p>
                    <div className="flex items-center justify-between mt-3 text-xs sm:text-sm text-gray-500">
                      <div className="flex items-center gap-1">
                        <Clock size={14} className="text-violet-400" />
                        <span>{doctor.experience}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Users size={14} className="text-violet-400" />
                        <span>{doctor.patients}</span>
                      </div>
                    </div>
                    <button className="w-full mt-3 sm:mt-4 bg-gradient-to-r from-violet-50 to-violet-100 text-violet-700 py-2 rounded-xl text-sm font-medium hover:from-violet-100 hover:to-violet-200 transition border border-violet-200">
                      Book Appointment
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-4">
            {doctors.slice(0, Math.min(doctors.length, 6)).map((_, index) => (
              <button
                key={index}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentDoctorIndex % 6 ? 'w-6 bg-violet-600' : 'bg-gray-300'
                }`}
                onClick={() => {
                  if (doctorsSliderRef.current) {
                    doctorsSliderRef.current.scrollTo({ left: index * 320, behavior: 'smooth' });
                    setCurrentDoctorIndex(index);
                  }
                }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* FACILITIES GALLERY SECTION */}
      <section id="facilities" className="px-4 sm:px-6 md:px-16 py-8 sm:py-12 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-6 sm:mb-8">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800">
              Our <span className="text-violet-600">Facilities</span>
            </h2>
            <div className="w-16 sm:w-24 h-1 bg-gradient-to-r from-violet-400 to-violet-600 mx-auto mt-4 rounded-full"></div>
            <p className="text-sm sm:text-base text-gray-600 mt-4 max-w-2xl mx-auto">
              State-of-the-art infrastructure for the best patient care
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {facilities.map((facility) => (
              <div 
                key={facility.id}
                className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all cursor-pointer"
              >
                <div className="relative h-48 sm:h-56 md:h-64 overflow-hidden">
                  <img 
                    src={facility.image} 
                    alt={facility.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                  
                  {/* Category Badge */}
                  <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium text-violet-600 shadow-sm">
                    {facility.category}
                  </div>
                  
                  {/* Title */}
                  <div className="absolute bottom-3 left-3 right-3">
                    <h3 className="text-white font-bold text-base sm:text-lg">{facility.title}</h3>
                  </div>
                  
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-r from-violet-600/80 to-purple-600/80 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <button className="bg-white text-violet-600 px-4 py-2 rounded-xl font-medium text-sm hover:scale-105 transition shadow-lg">
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REVIEWS SECTION */}
      <section id="reviews" className="px-4 sm:px-6 md:px-16 py-8 sm:py-2 bg-gradient-to-b from-white to-[#F6F7FF]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-6 sm:mb-8">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800">
              Patient <span className="text-violet-600">Reviews</span>
            </h2>
            <div className="w-16 sm:w-24 h-1 bg-gradient-to-r from-violet-400 to-violet-600 mx-auto mt-4 rounded-full"></div>
            <p className="text-sm sm:text-base text-gray-600 mt-4 max-w-2xl mx-auto">
              What our patients say about their experience with us
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {reviews.map((review) => (
              <div 
                key={review.id}
                className="bg-white rounded-2xl p-4 sm:p-5 shadow-lg hover:shadow-xl transition-all border border-gray-100 relative"
              >
                {/* Quote Icon */}
                <Quote className="absolute top-3 right-3 w-6 h-6 sm:w-8 sm:h-8 text-violet-200" />
                
                {/* Rating Stars */}
                <div className="flex gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      size={16} 
                      className={i < review.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
                    />
                  ))}
                </div>
                
                {/* Review Comment */}
                <p className="text-xs sm:text-sm text-gray-600 mb-4 line-clamp-3">
                  "{review.comment}"
                </p>
                
                {/* User Info */}
                <div className="flex items-center gap-3">
                  <img 
                    src={review.avatar} 
                    alt={review.name}
                    className="w-8 h-8 sm:w-10 sm:h-10 rounded-full object-cover border-2 border-violet-200"
                  />
                  <div>
                    <h4 className="font-semibold text-gray-800 text-sm">{review.name}</h4>
                    <p className="text-xs text-gray-500">{review.role} • {review.date}</p>
                  </div>
                </div>

                {/* Verified Badge */}
                <div className="absolute bottom-3 right-3">
                  <div className="flex items-center gap-1 text-green-600 bg-green-50 px-2 py-0.5 rounded-full text-xs">
                    <ThumbsUp size={10} />
                    <span>Verified</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* View All Button */}
          <div className="text-center mt-6 sm:mt-8">
            <button className="bg-gradient-to-r from-violet-500 to-violet-700 text-white px-6 sm:px-8 py-2 sm:py-3 rounded-xl font-medium hover:from-violet-600 hover:to-violet-800 transition shadow-lg hover:shadow-xl inline-flex items-center gap-2 text-sm sm:text-base">
              View All Reviews <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </section>

      {/* NEWSLETTER SECTION */}
      <section className="px-0 sm:px-6 py-8 sm:py-12">
        <div className="max-w-4xl mx-auto relative">
          {/* Decorative elements */}
          <div className="absolute -top-6 -left-6 w-16 sm:w-24 h-16 sm:h-24 bg-violet-200 rounded-full blur-3xl opacity-40"></div>
          <div className="absolute -bottom-6 -right-6 w-20 sm:w-32 h-20 sm:h-32 bg-purple-200 rounded-full blur-3xl opacity-40"></div>
          
          <div className="relative bg-gradient-to-r from-violet-600 via-violet-500 to-purple-600 rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 shadow-2xl overflow-hidden">
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0" style={{
                backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)",
                backgroundSize: "24px 24px"
              }}></div>
            </div>
            
            <div className="relative z-10 text-center">
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-white mb-2">Stay Updated with Healthcare Insights</h3>
              <p className="text-xs sm:text-sm text-white/90 mb-4 sm:mb-6 max-w-2xl mx-auto px-2">
                Subscribe to our newsletter and get the latest updates, features, and healthcare management tips directly in your inbox.
              </p>
              
              <div className="flex flex-col sm:flex-row max-w-md mx-auto bg-white/10 backdrop-blur-sm rounded-xl p-1">
                <input 
                  type="email" 
                  placeholder="Enter your email address" 
                  className="flex-1 px-3 sm:px-5 py-2 sm:py-3 rounded-t-xl sm:rounded-l-xl sm:rounded-tr-none bg-white/90 focus:outline-none focus:ring-2 focus:ring-white/50 text-gray-800 placeholder-gray-500 text-sm sm:text-base"
                />
                <button className="bg-white text-violet-600 px-4 sm:px-6 py-2 sm:py-3 rounded-b-xl sm:rounded-r-xl sm:rounded-bl-none font-semibold hover:bg-gray-100 transition flex items-center justify-center gap-2 shadow-lg group text-sm sm:text-base">
                  Subscribe <Send size={16} className="group-hover:translate-x-1 transition" />
                </button>
              </div>
              
              <p className="text-white/70 text-xs sm:text-sm mt-2">No spam. Unsubscribe anytime.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT FORM SECTION */}
      <section id="contact" className="px-4 sm:px-6 md:px-16 py-8 sm:py-12 bg-gradient-to-b from-white to-[#F6F7FF]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-6 sm:mb-8 md:mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">Get in <span className="text-violet-600">Touch</span></h2>
            <div className="w-16 sm:w-24 h-1 bg-gradient-to-r from-violet-400 to-violet-600 mx-auto mt-4 rounded-full"></div>
            <p className="text-sm sm:text-base text-gray-600 mt-4 max-w-2xl mx-auto px-4">
              Have questions about Hospitally? We're here to help you transform your healthcare management.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-start">
            {/* Left side - Contact Info Cards */}
            <div className="space-y-4 sm:space-y-6">
              {/* Emergency Card - Highlighted */}
              <div className="bg-white p-3 sm:p-4 rounded-2xl shadow-[0_20px_40px_rgba(108,77,255,0.12)] hover:shadow-[0_25px_50px_rgba(108,77,255,0.2)] transition border-l-4 border-violet-600">
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-violet-500 to-violet-600 rounded-xl flex items-center justify-center shadow-lg flex-shrink-0">
                    <PhoneCall className="w-5 h-5 sm:w-7 sm:h-7 text-white" />
                  </div>
                  <div>
                    <h4 className="text-lg sm:text-xl font-bold text-gray-800 mb-1">Emergency</h4>
                    <p className="text-sm sm:text-base md:text-lg text-violet-600 font-semibold">+1 (800) 234-5678</p>
                    <p className="text-xs sm:text-sm text-gray-500 flex items-center gap-1 mt-1">
                      <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-green-500 rounded-full"></span>
                      24/7 Available
                    </p>
                  </div>
                </div>
              </div>

              {/* Email Card */}
              <div className="bg-white p-3 sm:p-4 border-l-4 border-violet-600 rounded-2xl shadow-[0_20px_40px_rgba(108,77,255,0.08)] hover:shadow-[0_25px_50px_rgba(108,77,255,0.15)] transition">
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-violet-500 to-violet-600 rounded-xl flex items-center justify-center shadow-lg flex-shrink-0">
                    <Mail className="w-5 h-5 sm:w-7 sm:h-7 text-white" />
                  </div>
                  <div>
                    <h4 className="text-lg sm:text-xl font-bold text-gray-800 mb-1">Email Us</h4>
                    <p className="text-sm sm:text-base text-violet-600 font-semibold">support@hospitally.com</p>
                    <p className="text-xs sm:text-sm text-gray-500 mt-1">sales@hospitally.com</p>
                  </div>
                </div>
              </div>

              {/* Visit Card */}
              <div className="bg-white p-3 sm:p-4 border-l-4 border-violet-600 rounded-2xl shadow-[0_20px_40px_rgba(108,77,255,0.08)] hover:shadow-[0_25px_50px_rgba(108,77,255,0.15)] transition">
                <div className="flex items-center gap-3 sm:gap-4">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-violet-500 to-violet-600 rounded-xl flex items-center justify-center shadow-lg flex-shrink-0">
                    <MapPin className="w-5 h-5 sm:w-7 sm:h-7 text-white" />
                  </div>
                  <div>
                    <h4 className="text-lg sm:text-xl font-bold text-gray-800 mb-1">Visit Our Office</h4>
                    <p className="text-xs sm:text-sm text-gray-600">123 Healthcare Avenue</p>
                    <p className="text-xs text-gray-500">New York, NY 10001, United States</p>
                  </div>
                </div>
              </div>

              {/* Additional Info Card */}
              <div className="bg-gradient-to-r from-violet-50 to-purple-50 p-2 pl-4 sm:pl-8 rounded-2xl border border-violet-300">
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 bg-white rounded-full flex items-center justify-center shadow-sm flex-shrink-0">
                    <Heart className="w-4 h-4 sm:w-5 sm:h-5 text-violet-600 fill-violet-600" />
                  </div>
                  <p className="text-xs sm:text-sm text-gray-700">
                    <span className="font-semibold">Response time:</span> Within 2 hours
                  </p>
                </div>
              </div>
            </div>

            {/* Right side - Contact Form */}
            <div className="bg-white p-4 sm:p-5 md:p-6 px-4 sm:px-6 rounded-2xl sm:rounded-3xl shadow-[0_30px_60px_rgba(108,77,255,0.15)] hover:shadow-[0_35px_70px_rgba(108,77,255,0.2)] transition border border-violet-100">
              <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4">Send us a Message</h3>
              
              <div className="space-y-3 sm:space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div>
                    <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-2">First Name</label>
                    <input 
                      type="text" 
                      placeholder="John" 
                      className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg sm:rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-violet-400 focus:border-transparent transition bg-gray-50 hover:bg-white text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-2">Last Name</label>
                    <input 
                      type="text" 
                      placeholder="Doe" 
                      className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg sm:rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-violet-400 focus:border-transparent transition bg-gray-50 hover:bg-white text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-2">Email Address</label>
                  <input 
                    type="email" 
                    placeholder="john.doe@example.com" 
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg sm:rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-violet-400 focus:border-transparent transition bg-gray-50 hover:bg-white text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-2">Phone Number</label>
                  <input 
                    type="tel" 
                    placeholder="+1 (123) 456-7890" 
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg sm:rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-violet-400 focus:border-transparent transition bg-gray-50 hover:bg-white text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-2">Disease</label>
                  <input 
                    type="text" 
                    placeholder="How can we help you?" 
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg sm:rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-violet-400 focus:border-transparent transition bg-gray-50 hover:bg-white text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1 sm:mb-2">Your Message</label>
                  <textarea 
                    placeholder="Tell us more about your requirements..."
                    rows="2"
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg sm:rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-violet-400 focus:border-transparent transition bg-gray-50 hover:bg-white resize-none text-sm"
                  ></textarea>
                </div>

                <button className="w-full bg-gradient-to-r from-violet-500 to-violet-700 text-white px-4 sm:px-6 py-3 sm:py-4 rounded-lg sm:rounded-xl font-semibold hover:from-violet-600 hover:to-violet-800 transition shadow-lg hover:shadow-xl flex items-center justify-center gap-2 group text-sm sm:text-base">
                  Send Message <Send size={16} className="group-hover:translate-x-1 transition" />
                </button>
                
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gradient-to-b from-gray-900 to-gray-950 text-white pt-8 sm:pt-10 md:pt-12 pb-6 sm:pb-8 relative overflow-hidden">
        {/* Decorative background elements */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-violet-500 via-purple-500 to-pink-500"></div>
        <div className="absolute top-0 right-0 w-48 sm:w-64 md:w-96 h-48 sm:h-64 md:h-96 bg-violet-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-48 sm:w-64 md:w-96 h-48 sm:h-64 md:h-96 bg-purple-600/10 rounded-full blur-3xl"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-16 relative z-10">
          {/* Main Footer Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 sm:gap-8 mb-6 sm:mb-8">
            {/* Company Info - Larger column */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-2 mb-3 sm:mb-4">
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-r from-violet-500 to-violet-600 rounded-xl flex items-center justify-center shadow-lg flex-shrink-0">
                  <img src={logo} className="h-4 scale-200 sm:h-6 w-auto brightness-0 invert" alt="Hospitally" />
                </div>
                <span className="font-bold text-lg sm:text-xl md:text-2xl bg-gradient-to-r from-violet-400 to-purple-400 bg-clip-text text-transparent">
                  Hospitally
                </span>
              </div>
              <p className="text-xs sm:text-sm text-gray-400 leading-relaxed mb-3 sm:mb-4">
                Complete healthcare management platform for modern nursing homes. Streamline operations, appointments, and diagnostics with our all-in-one solution.
              </p>
              
            {/* Social Icons */}
        <div className="flex gap-2 sm:gap-3">
          <a href="#" className="bg-gray-800 hover:bg-violet-600 w-8 h-8 sm:w-10 sm:h-10 rounded-lg flex items-center justify-center transition-all hover:scale-110">
            <Facebook size={14} />
          </a>
          <a href="#" className="bg-gray-800 hover:bg-violet-600 w-8 h-8 sm:w-10 sm:h-10 rounded-lg flex items-center justify-center transition-all hover:scale-110">
            <Twitter size={14} />
          </a>
          <a href="#" className="bg-gray-800 hover:bg-violet-600 w-8 h-8 sm:w-10 sm:h-10 rounded-lg flex items-center justify-center transition-all hover:scale-110">
            <Instagram size={14} />
          </a>
          <a href="#" className="bg-gray-800 hover:bg-violet-600 w-8 h-8 sm:w-10 sm:h-10 rounded-lg flex items-center justify-center transition-all hover:scale-110">
            <Linkedin size={14} />
          </a>
        </div>

            </div>

            {/* Features */}
            <div className="relative left-0 md:left-16 lg:left-32">
              <h4 className="font-semibold text-base sm:text-lg mb-3 sm:mb-4 relative inline-block">
                Features
                <span className="absolute -bottom-1 left-0 w-6 sm:w-8 h-0.5 bg-gradient-to-r from-violet-400 to-violet-600 rounded-full"></span>
              </h4>
              <ul className="space-y-2 sm:space-y-3 text-xs sm:text-sm text-gray-400">
                {[
                  'Admin Dashboards',
                  'Doctor Booking', 
                  'Diagnostics Booking',
                  'WhatsApp OTP',
                  'Patient Dashboard'
                ].map((item, i) => (
                  <li key={i} className="hover:text-violet-400 transition flex items-center gap-2">
                    <span className="w-1 h-1 bg-gray-500 rounded-full"></span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div className="relative left-0 md:left-24 lg:left-48">
              <h4 className="font-semibold text-base sm:text-lg mb-3 sm:mb-4 relative inline-block">
                Contact Us
                <span className="absolute -bottom-1 left-0 w-6 sm:w-8 h-0.5 bg-gradient-to-r from-violet-400 to-violet-600 rounded-full"></span>
              </h4>
              <ul className="space-y-2 sm:space-y-3 text-xs sm:text-sm text-gray-400">
                <li className="flex items-start gap-2 sm:gap-3">
                  <PhoneCall size={14} className="text-violet-400 mt-0.5 flex-shrink-0" />
                  <span>+1 (800) 234-5678</span>
                </li>
                <li className="flex items-start gap-2 sm:gap-3">
                  <Mail size={14} className="text-violet-400 mt-0.5 flex-shrink-0" />
                  <span>support@hospitally.com</span>
                </li>
                <li className="flex items-start gap-2 sm:gap-3">
                  <MapPin size={14} className="text-violet-400 mt-0.5 flex-shrink-0" />
                  <span>123 Healthcare Ave, NY 10001</span>
                </li>
              </ul>

              {/* Newsletter */}
              <div className="mt-3 sm:mt-4">
                <h5 className="text-xs sm:text-sm font-semibold text-gray-300 mb-2">Newsletter</h5>
                <div className="flex">
                  <input 
                    type="email" 
                    placeholder="Your email" 
                    className="flex-1 px-2 sm:px-3 py-1.5 sm:py-2 rounded-l-lg bg-gray-800 border border-gray-700 focus:outline-none focus:ring-1 focus:ring-violet-500 text-white text-xs sm:text-sm placeholder-gray-500"
                  />
                  <button className="bg-gradient-to-r from-violet-500 to-violet-700 px-2 sm:px-3 py-1.5 sm:py-2 rounded-r-lg hover:from-violet-600 hover:to-violet-800 transition shadow-lg">
                    <Send size={14} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-gray-800 pt-4 sm:pt-5 mt-4 sm:mt-5">
            <div className="flex flex-col md:flex-row justify-between items-center gap-3 sm:gap-4">
              <p className="text-xs sm:text-sm text-gray-400 text-center md:text-left">
                © 2025 Hospitally. Xylenetech All rights reserved. 
              </p>
              <div className="flex flex-wrap justify-center gap-3 sm:gap-4 md:gap-6 text-xs sm:text-sm text-gray-400">
                <a href="#" className="hover:text-violet-400 transition">Privacy Policy</a>
                <a href="#" className="hover:text-violet-400 transition">Terms of Service</a>
                <a href="#" className="hover:text-violet-400 transition">Cookie Policy</a>
              </div>
              <div className="flex items-center gap-2 text-xs sm:text-sm">
                <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-green-500 rounded-full animate-pulse"></span>
                <span className="text-gray-400">24/7 Emergency Support</span>
              </div>
            </div>
         
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;