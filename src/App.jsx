

import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';

import Home from './pages/Home';
import Itinerary from './pages/Itinerary';
import Weather from './pages/Weather';
import Maps from './pages/Maps';
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import Wishlist from "./pages/Wishlist";
import MyTrips from "./pages/Mytrips";
import Login from "./pages/Login";
import Hotels from "./pages/Hotels";
import AiHelper from "./components/AiHelper";

// ✅ OUTSIDE App
const AnimatedBackground = () => {
  return (
    <div className="animated-bg">
      <div className="gradient-orb gradient-orb-1"></div>
      <div className="gradient-orb gradient-orb-2"></div>
      <div className="gradient-orb gradient-orb-3"></div>

      <div className="code-rain">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="code-line"
            style={{
              left: `${i * 5}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${8 + Math.random() * 4}s`
            }}
          >
            {
              ['const','let','function','return','import','export','async','await','class','interface']
              [Math.floor(Math.random() * 10)]
            }
          </div>
        ))}
      </div>

      <div className="grid-overlay"></div>
    </div>
  );
};

// ✅ ONLY ONE APP
function AppContent() {
  const location = useLocation();
  const isLoginPage = location.pathname === '/login';

  return (
    <>
      <AnimatedBackground />
      {!isLoginPage && <Navbar />}

      {isLoginPage ? (
        <Routes>
          <Route path="/login" element={<Login />} />
        </Routes>
      ) : (
        <div className="pt-24 page">
          <AnimatePresence mode="wait">
            <Routes>
              <Route
                path="/"
                element={
                  <ProtectedRoute>
                    <Home />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/itinerary"
                element={
                  <ProtectedRoute>
                    <Itinerary />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/weather"
                element={
                  <ProtectedRoute>
                    <Weather />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/maps"
                element={
                  <ProtectedRoute>
                    <Maps />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/wishlist"
                element={
                  <ProtectedRoute>
                    <Wishlist />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/mytrips"
                element={
                  <ProtectedRoute>
                    <MyTrips />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/hotels"
                element={
                  <ProtectedRoute>
                    <Hotels />
                  </ProtectedRoute>
                }
              />
            </Routes>
          </AnimatePresence>
        </div>
      )}
      <AiHelper />
    </>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;