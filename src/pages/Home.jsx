import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { DateRange } from 'react-date-range';
import 'react-date-range/dist/styles.css';
import 'react-date-range/dist/theme/default.css';

const Home = () => {
  const navigate = useNavigate();
  const API_KEY = import.meta.env.VITE_UNSPLASH_KEY;
  const [activeTab, setActiveTab] = useState("Beaches");
  const [apiDestinations, setApiDestinations] = useState([]);

  const [formData, setFormData] = useState({
    destination: '',
    travelers: 1,
    travelMode: 'car',
    budget: 'medium',
    fromDate: null,
    toDate: null
  });

  const [suggestions, setSuggestions] = useState([]);
  const [typedText, setTypedText] = useState('');
  const fullText = 'Your intelligent AI companion for exploring the heritage, hills, and coasts of India.';
  const [activeField, setActiveField] = useState("start");

  const [dateRange, setDateRange] = useState([
    {
      startDate: null,
      endDate: null,
      key: "selection",
    },
  ]);

  const [showCalendar, setShowCalendar] = useState(false);

  // Categories & Destinations Data
  const destinations = {
    Beaches: [
      "Goa",
      "Andaman",
      "Kovalam",
      "Varkala",
      "Pondicherry",
      "Gokarna",
      "Alleppey",
    ],
    Mountains: [
      "Manali",
      "Shimla",
      "Kashmir",
      "Leh",
      "Darjeeling",
      "Munnar",
      "Ooty",
      "Coorg",
    ],
    Cities: [
      "Delhi",
      "Mumbai",
      "Jaipur",
      "Bangalore",
      "Hyderabad",
      "Chennai",
      "Kolkata",
      "Udaipur",
    ],
  };

  const displayData = apiDestinations;

  const fetchDestinations = async (category) => {
    try {
      const places = destinations[category];
      const results = await Promise.all(
        places.map(async (place, index) => {
          const res = await fetch(
            `https://api.unsplash.com/search/photos?query=${place} india tourism&per_page=1&client_id=${API_KEY}`
          );
          const data = await res.json();
          return {
            id: index,
            name: place,
            description: category,
            image:
              data.results[0]?.urls?.regular ||
              "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
          };
        })
      );
      setApiDestinations(results);
    } catch (err) {
      console.error("API ERROR:", err);
    }
  };

  useEffect(() => {
    fetchDestinations(activeTab);
  }, [activeTab]);

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index < fullText.length) {
        setTypedText(fullText.slice(0, index + 1));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 40);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleClickOutside = () => setShowCalendar(false);
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  const handleChange = async (e) => {
    const { name, value } = e.target;

    setFormData(prev => ({
      ...prev,
      [name]: name === 'travelers' ? parseInt(value) : value
    }));

    if (name === "destination") {
      if (value.length >= 1) {
        try {
          const res = await fetch(
            `https://nominatim.openstreetmap.org/search?format=json&countrycodes=in&q=${value}`
          );
          const data = await res.json();
          setSuggestions(data);
        } catch (err) {
          console.error("Suggestions fetch error:", err);
        }
      } else {
        setSuggestions([]);
      }
    }
  };

  const getDays = () => {
    const start = dateRange[0].startDate;
    const end = dateRange[0].endDate;

    if (start && end) {
      const diff = end - start;
      return Math.ceil(diff / (1000 * 60 * 60 * 24)) + 1;
    }
    return 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.destination.trim()) return;

    const finalData = {
      ...formData,
      fromDate: dateRange[0].startDate,
      toDate: dateRange[0].endDate,
      duration: getDays() || 3 // default to 3 days if not set
    };

    sessionStorage.setItem('tripData', JSON.stringify(finalData));
    navigate('/itinerary');
  };

  const features = [
    {
      icon: "🤖",
      title: "Llama-3.3 AI Planner",
      desc: "Get deep, customized itineraries covering food, budget, and local tips in seconds.",
      action: () => document.getElementById("bookingForm")?.scrollIntoView({ behavior: "smooth" })
    },
    {
      icon: "🌤️",
      title: "Live Weather & Packing",
      desc: "Real-time atmospheric insights coupled with smart, weather-based packing check-lists.",
      action: () => navigate("/weather")
    },
    {
      icon: "🗺️",
      title: "Interactive Mapping",
      desc: "Visual coordinate plotting using Leaflet maps to trace your daily sight-seeing routes.",
      action: () => navigate("/maps")
    },
    {
      icon: "💼",
      title: "Trip Vault & Dashboard",
      desc: "Save your favorite plans, modify details, and manage wishlists via Firebase DB store.",
      action: () => navigate("/mytrips")
    }
  ];

  const testimonials = [
    {
      name: "Rohan Sharma",
      role: "Solo Traveler",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop",
      feedback: "Aetheria planned my 5-day trip to Manali perfectly. The weather packing suggestions were spot-on!"
    },
    {
      name: "Ananya Iyer",
      role: "Family Vacationer",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop",
      feedback: "Loved the Leaflet map feature! We could easily visual our route around Jaipur and save it to My Trips."
    },
    {
      name: "Vikram Malhotra",
      role: "Adventure Enthusiast",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop",
      feedback: "The AI budget breakdown was highly realistic. Unbeatable portfolio tool for travel planning."
    }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="page home-page min-h-screen py-10"
    >
      <div className="home-container max-w-7xl mx-auto px-6 space-y-24">

        {/* HERO SECTION */}
        <div className="relative grid lg:grid-cols-12 gap-12 items-center pt-8">
          {/* Glowing Blur Backgrounds */}
          <div className="absolute top-0 left-0 w-96 h-96 bg-purple-600/20 blur-[120px] rounded-full pointer-events-none" />
          <div className="absolute right-0 bottom-0 w-96 h-96 bg-cyan-600/20 blur-[120px] rounded-full pointer-events-none" />

          {/* Left Text */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-7 space-y-6 text-left relative z-10"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-300 text-xs font-semibold uppercase tracking-wider">
              ✨ Powered by Llama-3.3-70B
            </span>

            <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight">
              Explore India <br />
              <span className="bg-gradient-to-r from-cyan-400 via-fuchsia-400 to-purple-500 text-transparent bg-clip-text">
                Smarter & Faster
              </span>
            </h1>

            <p className="text-gray-300 text-lg md:text-xl font-medium min-h-[60px] leading-relaxed max-w-2xl">
              {typedText}
              <span className="animate-pulse text-cyan-400 ml-1">|</span>
            </p>

            <div className="flex flex-wrap gap-3 mt-6">
              <span className="text-gray-400 text-sm block w-full mb-1">Popular searches:</span>
              {["Goa", "Manali", "Coorg", "Jaipur", "Kerala"].map((place) => (
                <button
                  key={place}
                  onClick={() =>
                    setFormData(prev => ({
                      ...prev,
                      destination: place
                    }))
                  }
                  className="px-4 py-2 rounded-full border border-white/10 bg-white/5 hover:bg-cyan-500/20 hover:border-cyan-400/40 text-gray-200 text-sm transition-all duration-300 transform hover:scale-105"
                >
                  📍 {place}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Right Cards Showcase */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 hidden lg:flex flex-wrap gap-4 justify-center relative"
          >
            {displayData.slice(0, 3).map((place, idx) => (
              <motion.div
                whileHover={{ y: -10, rotate: idx % 2 === 0 ? 2 : -2 }}
                key={place.id}
                onClick={() =>
                  setFormData(prev => ({
                    ...prev,
                    destination: place.name
                  }))
                }
                className={`w-[240px] h-[170px] rounded-[24px] overflow-hidden relative cursor-pointer border border-white/10 shadow-2xl ${
                  idx === 1 ? "mt-8" : ""
                }`}
              >
                <img
                  src={place.image}
                  alt={place.name}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent p-5 flex items-end">
                  <h3 className="text-white text-lg font-bold tracking-wide">
                    {place.name}
                  </h3>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* FLOATING BOOKING CARD */}
        <motion.div 
          id="bookingForm"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mx-auto max-w-5xl p-8 md:p-12 rounded-[40px] border border-white/10 backdrop-blur-3xl bg-slate-900/60 shadow-2xl relative z-20"
        >
          <div className="mb-10 text-center md:text-left">
            <h2 className="text-3xl font-extrabold text-white tracking-wide">
              Create Custom AI Plan
            </h2>
            <p className="text-gray-400 mt-2">
              Fill in your details below to generate a tailored itinerary in seconds.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            
            {/* Input Row 1: Destination & Dates */}
            <div className="grid md:grid-cols-2 gap-8">
              
              {/* DESTINATION INPUT */}
              <div className="space-y-3">
                <label className="text-gray-300 text-sm font-semibold tracking-wider uppercase flex items-center gap-2">
                  <span>📍</span> Destination City
                </label>
                <div className="relative">
                  <input
                    type="text"
                    name="destination"
                    value={formData.destination}
                    onChange={handleChange}
                    placeholder="Search e.g. Shimla, Agra, Kovalam..."
                    autoComplete="off"
                    className="w-full rounded-2xl h-16 px-6 text-lg bg-white/5 border border-white/10 text-white outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all duration-300"
                  />
                  {suggestions.length > 0 && (
                    <ul className="absolute z-50 w-full rounded-2xl mt-3 overflow-hidden border border-white/10 backdrop-blur-xl bg-slate-950/95 shadow-2xl max-h-60 overflow-y-auto">
                      {suggestions.map((place, index) => (
                        <li
                          key={index}
                          onClick={() => {
                            setFormData(prev => ({
                              ...prev,
                              destination: place.display_name
                            }));
                            setSuggestions([]);
                          }}
                          className="px-5 py-4 hover:bg-cyan-500/10 cursor-pointer text-gray-200 hover:text-cyan-300 transition-all duration-200 border-b border-white/5 text-sm"
                        >
                          📍 {place.display_name}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>

              {/* DATE RANGE PICKER */}
              <div className="space-y-3 relative">
                <label className="text-gray-300 text-sm font-semibold tracking-wider uppercase flex items-center gap-2">
                  <span>📅</span> Travel Dates
                </label>
                
                <div className="flex gap-4">
                  <div
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveField("start");
                      setShowCalendar(true);
                    }}
                    className={`flex-1 rounded-2xl p-4 bg-white/5 border cursor-pointer transition-all duration-300 ${
                      activeField === "start" && showCalendar ? "border-cyan-500 bg-cyan-500/5 shadow-[0_0_15px_rgba(6,182,212,0.1)]" : "border-white/10 hover:bg-white/10"
                    }`}
                  >
                    <p className="text-gray-400 text-xs uppercase font-semibold">From</p>
                    <h4 className="text-white text-lg font-bold mt-1">
                      {dateRange[0].startDate ? dateRange[0].startDate.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' }) : "Add date"}
                    </h4>
                  </div>

                  <div
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveField("end");
                      setShowCalendar(true);
                    }}
                    className={`flex-1 rounded-2xl p-4 bg-white/5 border cursor-pointer transition-all duration-300 ${
                      activeField === "end" && showCalendar ? "border-cyan-500 bg-cyan-500/5 shadow-[0_0_15px_rgba(6,182,212,0.1)]" : "border-white/10 hover:bg-white/10"
                    }`}
                  >
                    <p className="text-gray-400 text-xs uppercase font-semibold">To</p>
                    <h4 className="text-white text-lg font-bold mt-1">
                      {dateRange[0].endDate ? dateRange[0].endDate.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' }) : "Add date"}
                    </h4>
                  </div>
                </div>

                {showCalendar && (
                  <div 
                    className="absolute z-50 mt-3 right-0 origin-top-right scale-95 border border-white/10 rounded-[32px] overflow-hidden shadow-2xl p-4 bg-slate-950/95 backdrop-blur-3xl animate-fadeIn"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <DateRange
                      onChange={(item) => {
                        let selection = item.selection;
                        if (activeField === "start") {
                          selection = {
                            ...selection,
                            startDate: selection.startDate,
                            endDate: selection.startDate
                          };
                          setActiveField("end");
                        } else {
                          if (
                            selection.startDate &&
                            selection.endDate &&
                            selection.startDate !== selection.endDate
                          ) {
                            setShowCalendar(false);
                          }
                        }
                        setDateRange([selection]);
                      }}
                      ranges={dateRange}
                      months={2}
                      direction="horizontal"
                      minDate={new Date()}
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Input Row 2: Travelers, Mode, Budget */}
            <div className="grid md:grid-cols-3 gap-6">
              
              {/* Travelers */}
              <div className="space-y-3">
                <label className="text-gray-300 text-sm font-semibold tracking-wider uppercase">
                  👥 Travelers
                </label>
                <input
                  type="number"
                  min="1"
                  name="travelers"
                  value={formData.travelers}
                  onChange={handleChange}
                  className="w-full rounded-2xl h-14 px-5 bg-white/5 border border-white/10 text-white outline-none focus:ring-2 focus:ring-cyan-500 transition-all duration-300"
                />
              </div>

              {/* Travel Mode */}
              <div className="space-y-3">
                <label className="text-gray-300 text-sm font-semibold tracking-wider uppercase">
                  🚗 Travel Mode
                </label>
                <select
                  name="travelMode"
                  value={formData.travelMode}
                  onChange={handleChange}
                  className="w-full rounded-2xl h-14 px-5 bg-[#141423] border border-white/10 text-white outline-none focus:ring-2 focus:ring-cyan-500 transition-all duration-300 cursor-pointer"
                >
                  <option value="car">🚗 Car / Taxi</option>
                  <option value="train">🚆 Train</option>
                  <option value="flight">✈️ Flight</option>
                </select>
              </div>

              {/* Budget */}
              <div className="space-y-3">
                <label className="text-gray-300 text-sm font-semibold tracking-wider uppercase">
                  💰 Budget Level
                </label>
                <select
                  name="budget"
                  value={formData.budget}
                  onChange={handleChange}
                  className="w-full rounded-2xl h-14 px-5 bg-[#141423] border border-white/10 text-white outline-none focus:ring-2 focus:ring-cyan-500 transition-all duration-300 cursor-pointer"
                >
                  <option value="low">💸 Low / Backpacker</option>
                  <option value="medium">💰 Medium / Standard</option>
                  <option value="luxury">👑 Luxury / Premium</option>
                </select>
              </div>
            </div>

            {/* Duration Display */}
            {getDays() > 0 && (
              <div className="text-center text-cyan-400 font-semibold text-sm">
                📊 Calculated Trip Duration: {getDays()} Days
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-5 rounded-[24px] text-lg font-bold text-white bg-gradient-to-r from-violet-600 via-fuchsia-500 to-cyan-500 shadow-xl hover:shadow-[0_0_30px_rgba(124,58,237,0.4)] transition-all duration-300 transform hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-2"
            >
              Generate AI Itinerary 🚀
            </button>
          </form>
        </motion.div>

        {/* EXPLORE CATEGORIES CAROUSEL */}
        <div className="space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h2 className="text-3xl font-extrabold text-white tracking-wide">Trending Destinations</h2>
              <p className="text-gray-400 mt-2">Browse handpicked local spots categorized by geography</p>
            </div>
            
            <div className="flex gap-2">
              {["Beaches", "Mountains", "Cities"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all duration-300 ${
                    activeTab === tab
                      ? "bg-white text-black shadow-lg"
                      : "bg-white/5 border border-white/5 text-gray-300 hover:bg-white/10"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="relative">
            {/* Scroll buttons */}
            <button
              onClick={() =>
                document.getElementById("scrollContainer").scrollBy({ left: -350, behavior: "smooth" })
              }
              className="absolute -left-6 top-1/2 -translate-y-1/2 bg-[#0f172a]/80 backdrop-blur-md text-white w-12 h-12 rounded-full z-20 shadow-xl border border-white/10 flex items-center justify-center hover:bg-cyan-500 hover:text-white transition duration-300"
            >
              ◀
            </button>

            <div
              id="scrollContainer"
              className="flex gap-6 overflow-x-auto scroll-smooth no-scrollbar pb-6"
            >
              {displayData.map((place) => (
                <motion.div
                  key={place.id}
                  onClick={() =>
                    setFormData({
                      ...formData,
                      destination: place.name,
                    })
                  }
                  whileHover={{ scale: 1.02 }}
                  className="relative min-w-[300px] md:min-w-[340px] h-[220px] rounded-[32px] overflow-hidden cursor-pointer group flex-shrink-0 border border-white/10 shadow-lg"
                >
                  <img
                    src={place.image}
                    alt={place.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent p-6 flex flex-col justify-between">
                    <span className="bg-white/10 backdrop-blur-md border border-white/10 text-white text-xs font-semibold px-3 py-1 rounded-full w-fit">
                      🌴 {activeTab}
                    </span>
                    <div>
                      <h2 className="text-white text-3xl font-extrabold tracking-wide">
                        {place.name}
                      </h2>
                      <p className="text-gray-300 text-xs mt-1">Click to set as destination</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <button
              onClick={() =>
                document.getElementById("scrollContainer").scrollBy({ left: 350, behavior: "smooth" })
              }
              className="absolute -right-6 top-1/2 -translate-y-1/2 bg-[#0f172a]/80 backdrop-blur-md text-white w-12 h-12 rounded-full z-20 shadow-xl border border-white/10 flex items-center justify-center hover:bg-cyan-500 hover:text-white transition duration-300"
            >
              ▶
            </button>
          </div>
        </div>

        {/* PORTFOLIO SHOWCASE: APP FEATURES GRID */}
        <div className="space-y-10 py-8">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-wide">Advanced Features Workspace</h2>
            <p className="text-gray-400 mt-3">An architectural overview of the full stack skills integrated into this travel platform</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feat, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -8 }}
                onClick={feat.action}
                className="p-8 rounded-[32px] border border-white/10 bg-slate-900/30 backdrop-blur-xl flex flex-col justify-between hover:border-cyan-500/30 transition-all duration-300 shadow-xl cursor-pointer hover:bg-slate-900/50"
              >
                <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-purple-600/20 border border-cyan-400/20 flex items-center justify-center text-3xl shadow-lg mb-6">
                  {feat.icon}
                </div>
                <div className="space-y-2">
                  <h3 className="text-white text-xl font-bold tracking-wide">{feat.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{feat.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* TESTIMONIALS SECTION */}
        <div className="space-y-10 py-8">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-extrabold text-white tracking-wide">Loved by Travelers</h2>
            <p className="text-gray-400 mt-2">See what users have experienced with our smart itineraries</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((test, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.02 }}
                className="p-8 rounded-[32px] border border-white/5 bg-slate-900/20 backdrop-blur-md flex flex-col justify-between"
              >
                <p className="text-gray-300 italic text-sm leading-relaxed">
                  "{test.feedback}"
                </p>
                <div className="flex items-center gap-4 mt-6">
                  <img
                    src={test.avatar}
                    alt={test.name}
                    className="w-12 h-12 rounded-full border border-white/10 object-cover"
                  />
                  <div>
                    <h4 className="text-white font-bold text-sm">{test.name}</h4>
                    <span className="text-cyan-400 text-xs font-semibold">{test.role}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* FOOTER */}
        <footer className="pt-10 pb-6 border-t border-white/5 text-center text-sm text-gray-500 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p>© {new Date().getFullYear()} Aetheria - AI Travel Planner. All rights reserved.</p>
          <div className="flex gap-6">
            <span className="hover:text-gray-300 cursor-pointer">About Project</span>
            <span className="hover:text-gray-300 cursor-pointer">API Docs</span>
            <span className="hover:text-gray-300 cursor-pointer">GitHub Code</span>
          </div>
        </footer>

      </div>
    </motion.div>
  );
};

export default Home;