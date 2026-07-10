import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { generateItinerary } from '../api';
import { db, auth } from "../firebase";
import { collection, addDoc } from "firebase/firestore";
import TripDashboard from "../components/TripDashboard.jsx";
import DestinationGallery from "../components/DestinationGallery";
const Itinerary = () => {
  const navigate = useNavigate();
  const [tripData, setTripData] = useState(null);
  const [itinerary, setItinerary] = useState(null);
const [activeImage, setActiveImage] = useState(0);
const [images, setImages] = useState([]);
const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');
const API_KEY = import.meta.env.VITE_UNSPLASH_KEY;
  useEffect(() => {
    
    // Get trip data from sessionStorage
    const stored = sessionStorage.getItem('tripData');
    if (!stored) {
      navigate('/');
      return;
    }

    const data = JSON.parse(stored);
    setTripData(data);
    fetchItinerary(data);
    fetchImages(data.destination || "travel");
  }, [navigate]);
useEffect(() => {
  const sliderLimit = Math.min(images.length, 5);
  if (sliderLimit === 0) return;

  const interval = setInterval(() => {
    setActiveImage((prev) => (prev + 1) % sliderLimit);
  }, 4000);

  return () => clearInterval(interval);
}, [images]);
  const fetchItinerary = async (data) => {
    try {
      setLoading(true);
      setError(null);
      const result = await generateItinerary(data);
      setItinerary(result);
    } catch (err) {
      console.error('Error fetching itinerary:', err);
      setError(err.error || 'Failed to generate itinerary. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: { type: 'spring', stiffness: 100, damping: 15 }
    }
  };
const handleAddToWishlist = async () => {
  const user = auth.currentUser;

  if (!user) {
    alert("Login first");
    return;
  }

  try {
    await addDoc(
      collection(db, "users", user.uid, "wishlist"),
      {
        city: itinerary?.destination || tripData?.destination,
        days: tripData?.duration,
        budget: tripData?.budget,
        createdAt: new Date(),
      }
    );

    alert("Added to Wishlist ❤️");
  } catch (err) {
    console.log(err);
  }
};
const fetchImages = async (city) => {
  try {
    const res = await fetch(
      `https://api.unsplash.com/search/photos?query=${city}&client_id=${API_KEY}&per_page=20`
    );
    const data = await res.json();

    const urls = data.results.map((img) => img.urls.regular);
    setImages(urls);
  } catch (err) {
    console.log("Image fetch error:", err);
  }
};
const handleAddToTrips = async () => {
  const user = auth.currentUser;

  console.log("User:", user);

  if (!user) {
    alert("Login first");
    return;
  }

  try {
    console.log("Saving to Firestore...");

    const docRef = await addDoc(
      collection(db, "users", user.uid, "myTrips"),
      {
        city: itinerary?.destination || tripData?.destination,
        days: tripData?.duration,
        budget: tripData?.budget,
        createdAt: new Date(),
      }
    );

    console.log("Saved successfully:", docRef.id);
    alert("Added to My Trips 💼");

  } catch (err) {
    console.error("🔥 FIREBASE ERROR:", err);
    alert("Error saving to Firebase");
  }
};
  if (loading) {
    return (
      <motion.div 
        className="page itinerary-page"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <div className="loading-container">
          <motion.div 
            className="loading-spinner"
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          >
            <span className="spinner-icon">🧳</span>
          </motion.div>
          <motion.div 
            className="loading-text"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <span className="typing-dots">
              Generating your itinerary<span className="dots">...</span>
            </span>
          </motion.div>
          <div className="loading-progress">
            <motion.div 
              className="progress-bar"
              initial={{ width: 0 }}
              animate={{ width: '100%' }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </div>
      </motion.div>
    );
  }

  if (error) {
    return (
      <motion.div 
        className="page itinerary-page"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <div className="error-container">
          <motion.div 
            className="error-card glass-card"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
          >
            <span className="error-icon">😔</span>
            <h2>Oops! Something went wrong</h2>
            <p>{error}</p>
            <div className="error-actions">
              <button 
                onClick={() => fetchItinerary(tripData)}
                className="retry-btn"
              >
                Try Again
              </button>
              <Link to="/" className="back-btn">
                Back to Home
              </Link>
            </div>
          </motion.div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div 
      className="page itinerary-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="itinerary-container">
        {/* Header */}
     <motion.div
  initial={{ opacity: 0, scale: 1.02 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{ duration: 0.6 }}
  className="
  relative
  h-[500px]
  rounded-[40px]
  overflow-hidden
  shadow-2xl
  "
>

  {/* Background Image */}
  <img
    src={images.slice(0, 5)[activeImage]}
    alt="destination"
    className="absolute inset-0 w-full h-full object-cover"
  />

  {/* Dark Overlay */}
  <div className="absolute inset-0 bg-black/50" />

  {/* Top Bar */}
  <div className="absolute top-6 left-6 right-6 z-20 flex justify-between items-center">

    <Link
      to="/"
      className="
      px-5 py-3
      rounded-full
      bg-white/10
      backdrop-blur-xl
      border border-white/10
      text-white
      "
    >
      ← Back
    </Link>

    <div className="flex gap-3">

      <button
        onClick={handleAddToWishlist}
        className="
        px-5 py-3
        rounded-full
        bg-white/10
        backdrop-blur-xl
        border border-white/10
        text-white
        hover:scale-105
        transition
        "
      >
        ❤️ Wishlist
      </button>

      <button
        onClick={handleAddToTrips}
        className="
        px-5 py-3
        rounded-full
        bg-cyan-500/20
        backdrop-blur-xl
        border border-cyan-400/30
        text-white
        hover:scale-105
        transition
        "
      >
        💼 Save Trip
      </button>

    </div>
  </div>

  {/* Bottom Content */}
  <div className="absolute bottom-8 left-8 right-8 z-20">

    <div className="
      max-w-3xl
      rounded-[32px]
      p-8
      bg-white/10
      backdrop-blur-2xl
      border border-white/10
    ">

      <span className="text-cyan-300 text-sm">
        ✨ AI Generated Travel Plan
      </span>

      <h1 className="text-5xl font-bold text-white mt-3">
        {itinerary?.destination || tripData?.destination}
      </h1>

      <p className="text-gray-300 mt-3 text-lg">
        Personalized itinerary for your dream trip
      </p>

      <div className="flex flex-wrap gap-4 mt-6">

        <span className="bg-white/10 px-4 py-2 rounded-full text-white">
          📅 {tripData?.duration} Days
        </span>

        <span className="bg-white/10 px-4 py-2 rounded-full text-white">
          👥 {tripData?.travelers} Traveller
        </span>

        <span className="bg-white/10 px-4 py-2 rounded-full text-white">
          🚗 {tripData?.travelMode}
        </span>

        <span className="bg-white/10 px-4 py-2 rounded-full text-white capitalize">
          💰 {tripData?.budget}
        </span>

      </div>
    </div>

    {/* Slider Dots */}
    <div className="flex gap-3 mt-6 ml-3 flex-wrap">
      {images.slice(0, 5).map((_, i) => (
        <button
          key={i}
          onClick={() => setActiveImage(i)}
          className={`h-3 rounded-full transition-all ${
            i === activeImage
              ? "w-10 bg-white"
              : "w-3 bg-white/40"
          }`}
        />
      ))}
    </div>
  </div>
</motion.div>
    {/* Trip Analytics Dashboard */}
<div className="mt-8">
  <DestinationGallery
    city={itinerary?.destination}
    images={images}
  />

  <TripDashboard
    tripData={tripData}
    itinerary={itinerary}
  />
</div>
{/* Premium Navigation Tabs */}
<motion.div
  className="itinerary-tabs"
  initial={{ y: 20, opacity: 0 }}
  animate={{ y: 0, opacity: 1 }}
  transition={{ delay: 0.2 }}
>
  <button
    className={`tab-btn ${activeTab === "overview" ? "active" : ""}`}
    onClick={() => setActiveTab("overview")}
  >
    📋 Overview
  </button>

  <button
    className={`tab-btn ${activeTab === "days" ? "active" : ""}`}
    onClick={() => setActiveTab("days")}
  >
    🗓️ Day Plan
  </button>

  <Link to="/weather" className="tab-btn">
    🌤️ Weather
  </Link>

  <Link to="/maps" className="tab-btn">
    🗺️ Maps
  </Link>
</motion.div>
        {/* Content */}
        <AnimatePresence mode="wait">
          {activeTab === 'overview' && (
            <motion.div 
              key="overview"
              className="overview-section"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0, y: -20 }}
            >
              {/* Summary Card */}
              <motion.div className="summary-card glass-card" variants={cardVariants}>
                <h2 className="section-title">
                  <span className="title-decoration">//</span> Trip Summary
                </h2>
                <div style={{ marginBottom: "15px" }}>
  <button onClick={handleAddToWishlist}>
    ❤️ Add to Wishlist
  </button>

  <button onClick={handleAddToTrips} style={{ marginLeft: "10px" }}>
    💼 Save to My Trips
  </button>
</div>
                <div className="summary-grid">
                  <div className="summary-item">
                    <span className="summary-label">Total Estimated Cost</span>
                    <span className="summary-value cost">
                      {itinerary?.total_estimated_cost || '₹50,000'}
                    </span>
                  </div>
                  <div className="summary-item">
                    <span className="summary-label">Best Season</span>
                    <span className="summary-value">
                      {itinerary?.best_season || 'October - March'}
                    </span>
                  </div>
                  <div className="summary-item">
                    <span className="summary-label">Local Transport</span>
                    <span className="summary-value">
                      {itinerary?.local_transport || 'Auto-rickshaw, Metro'}
                    </span>
                  </div>
                </div>
              </motion.div>

              {/* Food Specialties */}
              {itinerary?.food_specialties && (
                <motion.div className="food-card glass-card" variants={cardVariants}>
                  <h2 className="section-title">
                    <span className="title-decoration">//</span> Must Try Foods
                  </h2>
                  <div className="food-tags">
                    {itinerary.food_specialties.map((food, index) => (
                      <motion.span 
                        key={index}
                        className="food-tag"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        🍛 {food}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Quick Tips */}
              <motion.div className="tips-card glass-card" variants={cardVariants}>
                <h2 className="section-title">
                  <span className="title-decoration">//</span> Quick Tips
                </h2>
                <ul className="tips-list">
                  <li>Always carry bottled water</li>
                  <li>Respect local customs and dress modestly at religious places</li>
                  <li>Keep emergency numbers saved</li>
                  <li>Use registered taxi services</li>
                  <li>Try local street food from hygienic stalls</li>
                </ul>
              </motion.div>
            </motion.div>
          )}

          {activeTab === "days" && (
  <motion.div
    key="days"
    className="days-section space-y-10 mt-10"
    variants={containerVariants}
    initial="hidden"
    animate="visible"
    exit={{ opacity: 0, y: -20 }}
  >
    {itinerary?.days?.map((day, index) => (
      <motion.div
        key={index}
        variants={cardVariants}
        className="
          relative
          group
          rounded-[38px]
          overflow-hidden
          border border-white/10
          bg-gradient-to-br
          from-white/10
          via-white/5
          to-transparent
          backdrop-blur-3xl
          p-8
          shadow-[0_20px_60px_rgba(0,0,0,0.35)]
          hover:scale-[1.015]
          transition-all
          duration-500
        "
      >
        {/* Glow effect */}
        <div
          className="
            absolute
            inset-0
            opacity-0
            group-hover:opacity-100
            transition
            duration-500
            bg-gradient-to-r
            from-cyan-500/10
            via-fuchsia-500/10
            to-violet-500/10
          "
        />

        {/* Header */}
        <div className="relative z-10 flex justify-between items-start">
          <div>
            <span className="text-cyan-300 text-sm tracking-[3px] uppercase">
              Day {day.day}
            </span>

            <h2 className="text-4xl font-bold text-white mt-2">
              Adventure Plan
            </h2>
          </div>

          <div className="px-5 py-3 rounded-full bg-white/10 text-white backdrop-blur-xl">
            ⏰ {day.best_time || "All Day"}
          </div>
        </div>

        {/* Places */}
        <div className="relative z-10 mt-8">
          <h3 className="text-white font-semibold text-xl mb-4">
            📍 Places to Visit
          </h3>

          <div className="flex flex-wrap gap-3">
            {day.places?.map((place, pIndex) => (
              <div
                key={pIndex}
                className="
                  px-5 py-3
                  rounded-2xl
                  bg-white/10
                  border border-white/10
                  text-white
                  hover:-translate-y-1
                  transition
                "
              >
                {place}
              </div>
            ))}
          </div>
        </div>

        {/* Activities */}
        <div className="relative z-10 mt-10">
          <h3 className="text-white font-semibold text-xl mb-5">
            🎯 Activities
          </h3>

          <div className="space-y-4">
            {day.activities?.map((activity, aIndex) => (
              <div
                key={aIndex}
                className="
                  flex items-center gap-4
                  rounded-[24px]
                  p-5
                  bg-black/20
                  border border-white/10
                  hover:translate-x-2
                  transition
                "
              >
                <div
                  className="
                    h-12 w-12
                    rounded-2xl
                    flex items-center justify-center
                    bg-gradient-to-br
                    from-cyan-500
                    to-violet-500
                    shadow-lg
                  "
                >
                  ✨
                </div>

                <span className="text-white text-lg">
                  {activity}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div
          className="
            relative z-10
            mt-8
            flex justify-between items-center
            border-t border-white/10
            pt-6
          "
        >
          <div>
            <p className="text-gray-400 text-sm">
              Estimated Cost
            </p>

            <h2 className="text-green-400 text-4xl font-bold">
              ₹ {day.estimated_cost}
            </h2>
          </div>

          {day.tips?.[0] && (
            <div
              className="
                max-w-sm
                rounded-[24px]
                bg-cyan-500/10
                border border-cyan-500/20
                p-5
              "
            >
              <p className="text-cyan-300 text-sm mb-2">
                💡 Travel Tip
              </p>

              <p className="text-white">
                {day.tips[0]}
              </p>
            </div>
          )}
        </div>
      </motion.div>
    ))}
              </motion.div>
          )}
          </AnimatePresence>
          </div>
          </motion.div>
  );
};

export default Itinerary;