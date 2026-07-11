import React, { useEffect, useState } from "react";
import { signInWithPopup, onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword } from "firebase/auth";
import { auth, provider } from "../firebase";
import { useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";

const Login = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [mockEmail, setMockEmail] = useState("");
  const [mockPassword, setMockPassword] = useState("");
  const [mockSuccess, setMockSuccess] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);

  // 3D Tilt Hook Logic for Login Card
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e) => {
    const card = e.currentTarget;
    const box = card.getBoundingClientRect();
    const x = e.clientX - box.left - box.width / 2;
    const y = e.clientY - box.top - box.height / 2;
    setRotateX(-y / 20); // vertical tilt
    setRotateY(x / 20);  // horizontal tilt
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        const storedTrip = sessionStorage.getItem("tripData");
        if (storedTrip) {
          navigate("/itinerary");
        } else {
          navigate("/");
        }
      }
    });
    return () => unsubscribe();
  }, [navigate]);

  const handleGoogleLogin = async () => {
    setLoading(true);
    setError(null);
    try {
      await signInWithPopup(auth, provider);
    } catch (err) {
      console.error("Login Error:", err);
      setError(err.message || "Failed to log in. Please try again.");
      setLoading(false);
    }
  };

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    if (!mockEmail || !mockPassword) {
      setError("Please fill in email and password credentials.");
      return;
    }
    setLoading(true);
    setError(null);
    try {
      if (isSignUp) {
        await createUserWithEmailAndPassword(auth, mockEmail, mockPassword);
      } else {
        await signInWithEmailAndPassword(auth, mockEmail, mockPassword);
      }
    } catch (err) {
      console.error("Auth Error:", err);
      if (err.code === "auth/user-not-found") {
        setError("Account not found. Click 'Sign Up' below to create one!");
      } else if (err.code === "auth/wrong-password") {
        setError("Incorrect password. Please try again.");
      } else if (err.code === "auth/email-already-in-use") {
        setError("Email is already registered. Please login instead.");
      } else if (err.code === "auth/weak-password") {
        setError("Password should be at least 6 characters.");
      } else if (err.code === "auth/invalid-credential") {
        setError("Invalid credentials. Please verify your email and password.");
      } else {
        setError(err.message || "Authentication failed. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-12 overflow-hidden bg-[#07070e] relative text-white">
      {/* Dynamic atmospheric ambient colors */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-600/10 blur-[150px] rounded-full pointer-events-none z-0" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-cyan-600/10 blur-[150px] rounded-full pointer-events-none z-0" />

      {/* LEFT PANEL: Splendid Visual Travel Panel (hidden on mobile) */}
      <motion.div
        initial={{ opacity: 0, x: -100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="hidden lg:flex lg:col-span-5 relative flex-col justify-between p-12 overflow-hidden border-r border-white/10"
      >
        {/* Background Image Panel */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1548013146-72479768bada?w=800&q=80"
            alt="Agra Taj Mahal Sunrise"
            className="w-full h-full object-cover opacity-60 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-[#07070e] via-[#07070e]/40 to-transparent" />
        </div>

        {/* Content Overlay */}
        <div className="relative z-10 space-y-3">
          <Link to="/" className="text-2xl font-black bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent tracking-widest">
            AETHERIA
          </Link>
          <p className="text-xs text-cyan-300 font-semibold tracking-widest uppercase">AI Travel Laboratory</p>
        </div>

        <div className="relative z-10 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="p-6 rounded-[24px] border border-white/10 backdrop-blur-md bg-black/35 shadow-2xl space-y-3"
          >
            <span className="text-3xl">🕌</span>
            <h3 className="text-xl font-bold text-white leading-snug">Explore the Golden Triangle & Beyond</h3>
            <p className="text-gray-300 text-xs leading-relaxed">
              Plan custom routes, map locations with custom Leaflet markers, check live forecasts, and manage your wishlist.
            </p>
          </motion.div>

          <div className="flex justify-between items-center text-xs text-gray-400 pt-4">
            <span className="flex items-center gap-1.5 bg-white/5 border border-white/10 px-3 py-1.5 rounded-full">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
              Agra, India
            </span>
            <span>Unsplash Archive</span>
          </div>
        </div>
      </motion.div>

      {/* RIGHT PANEL: Interactive 3D Auth Portal */}
      <div className="lg:col-span-7 flex flex-col justify-center items-center p-6 md:p-12 relative z-10 min-h-screen">
        
        {/* Responsive Logo for Mobile/Tablet */}
        <div className="lg:hidden mb-8 text-center">
          <h2 className="text-3xl font-black bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
            AETHERIA
          </h2>
          <p className="text-xs text-gray-400 mt-1">AI Travel Laboratory</p>
        </div>

        {/* Floating 3D Tilting Form Card */}
        <motion.div
          style={{
            rotateX: rotateX,
            rotateY: rotateY,
            transformStyle: "preserve-3d",
            perspective: 1000,
          }}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="w-full max-w-lg rounded-[40px] border border-white/10 bg-slate-900/40 backdrop-blur-3xl p-8 md:p-12 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.7)] transition-all duration-300 ease-out"
        >
          {/* Card Front Heading */}
          <div className="mb-8 text-center" style={{ transform: "translateZ(50px)" }}>
            <span className="inline-block text-4xl mb-4 animate-bounce">{isSignUp ? '✨' : '🔑'}</span>
            <h2 className="text-3xl font-extrabold tracking-wide text-white">{isSignUp ? 'Create Account' : 'Traveler Login'}</h2>
            <p className="text-gray-400 text-sm mt-2">{isSignUp ? 'Sign up to start planning your dream trips' : 'Unlock personalized travel planners & dashboards'}</p>
          </div>

          {error && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mb-6 p-4 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs leading-relaxed"
            >
              ⚠️ {error}
            </motion.div>
          )}



          {/* EMAIL & PASSWORD AUTH FORM */}
          <form onSubmit={handleAuthSubmit} className="space-y-6" style={{ transform: "translateZ(30px)" }}>
            
            {/* EMAIL ADRESS */}
            <div className="space-y-2">
              <label className="text-gray-300 text-xs font-semibold uppercase tracking-wider block">Email Address</label>
              <div className="relative">
                <input
                  type="email"
                  required
                  value={mockEmail}
                  onChange={(e) => setMockEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full rounded-2xl h-14 pl-12 pr-4 bg-white/5 border border-white/10 text-white outline-none focus:ring-2 focus:ring-cyan-500 transition-all duration-300"
                />
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-lg">✉️</span>
              </div>
            </div>

            {/* PASSWORD */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs">
                <label className="text-gray-300 font-semibold uppercase tracking-wider">Password</label>
                <span className="text-cyan-400 hover:underline cursor-pointer">Forgot?</span>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={mockPassword}
                  onChange={(e) => setMockPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-2xl h-14 pl-12 pr-12 bg-white/5 border border-white/10 text-white outline-none focus:ring-2 focus:ring-cyan-500 transition-all duration-300"
                />
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-lg">🔒</span>
                
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition"
                >
                  {showPassword ? "👁️" : "🙈"}
                </button>
              </div>
            </div>

            {/* KEEP SIGNED IN CHECKBOX */}
            <div className="flex items-center justify-between text-xs text-gray-400">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="rounded border-white/10 bg-white/5 text-cyan-500 focus:ring-cyan-500 h-4 w-4" />
                Keep me signed in
              </label>
              <span>V1.4 Production</span>
            </div>

            {/* LOGIN / SIGNUP BUTTON */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/10 text-white font-bold text-sm transition duration-300 transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Please wait...' : isSignUp ? 'Create Account' : 'Sign In'}
            </button>

            {/* TOGGLE SIGN IN / SIGN UP */}
            <p className="text-center text-xs text-gray-400 mt-2">
              {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
              <button
                type="button"
                onClick={() => { setIsSignUp(!isSignUp); setError(null); }}
                className="text-cyan-400 hover:underline font-semibold"
              >
                {isSignUp ? 'Sign In' : 'Sign Up'}
              </button>
            </p>
          </form>

          {/* DIVIDER */}
          <div className="my-8 flex items-center justify-between text-xs text-gray-500" style={{ transform: "translateZ(20px)" }}>
            <div className="h-px bg-white/10 w-full" />
            <span className="px-4 shrink-0 uppercase tracking-widest">or login with</span>
            <div className="h-px bg-white/10 w-full" />
          </div>

          {/* REAL GOOGLE AUTHENTICATION BUTTON */}
          <button
            onClick={handleGoogleLogin}
            disabled={loading}
            style={{ transform: "translateZ(40px)" }}
            className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-violet-600 to-cyan-500 text-white font-bold text-sm hover:shadow-[0_0_25px_rgba(6,182,212,0.3)] transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
          >
            {loading ? (
              <div className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full" />
            ) : (
              <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="currentColor">
                <path
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  fill="currentColor"
                />
                <path
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  fill="currentColor"
                />
                <path
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                  fill="currentColor"
                />
                <path
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  fill="currentColor"
                />
              </svg>
            )}
            <span>{loading ? "Verifying..." : "Continue with Google"}</span>
          </button>
        </motion.div>

        {/* Small Back to Home link */}
        <Link to="/" className="text-gray-500 hover:text-cyan-400 text-xs mt-8 transition">
          ← Back to Dashboard Home
        </Link>
      </div>
    </div>
  );
};

export default Login;
