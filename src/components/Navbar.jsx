import React, { useState, useRef, useEffect } from "react";
import { signInWithPopup, signOut, onAuthStateChanged } from "firebase/auth";
import { auth, provider } from "../firebase";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [user, setUser] = useState(null);

  const dropdownRef = useRef();
  const langRef = useRef();
  const navigate = useNavigate();

  // Auth
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, setUser);
    return () => unsubscribe();
  }, []);

  const handleLogin = async () => {
    const res = await signInWithPopup(auth, provider);
    setUser(res.user);
  };

  const handleLogout = async () => {
    await signOut(auth);
    setUser(null);
  };

  // Close dropdowns
  useEffect(() => {
    const close = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) setOpen(false);
      if (langRef.current && !langRef.current.contains(e.target)) setLangOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  return (
    <nav className="fixed top-0 w-full z-50 bg-gradient-to-r from-[#0f172a] via-[#1e293b] to-[#0f172a] shadow-lg">
      
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-3 flex items-center justify-between text-white">

        {/* LEFT: Logo */}
        <div className="flex items-center gap-8">
          <div 
  onClick={() => navigate("/")}
  className="flex items-center gap-2 cursor-pointer"
>
  <span className="text-2xl">✨</span>
  <span className="text-xl md:text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
    Aetheria
  </span>
</div>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-6 text-sm font-medium">
            <p onClick={() => navigate("/")} className="cursor-pointer hover:text-cyan-400">Home</p>
            <p onClick={() => navigate("/hotels")} className="cursor-pointer hover:text-cyan-400">Hotels</p>
            <p onClick={() => navigate("/mytrips")} className="cursor-pointer hover:text-cyan-400">My Trips</p>
            <p onClick={() => navigate("/wishlist")} className="cursor-pointer hover:text-cyan-400">Wishlist</p>
          </div>
        </div>

        {/* RIGHT */}
        <div className="flex items-center gap-3 md:gap-5">

          {/* 🌍 Language */}
          <div className="relative" ref={langRef}>
            <div
              onClick={() => setLangOpen(!langOpen)}
              className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20 cursor-pointer text-sm"
            >
              🇮🇳 INR | ENG ⌄
            </div>

            {langOpen && (
              <div className="absolute right-0 mt-2 w-44 bg-white text-black rounded-xl shadow-xl p-3 animate-fadeIn">
                <p className="hover:text-blue-500 cursor-pointer">🇮🇳 INR</p>
                <p className="hover:text-blue-500 cursor-pointer">🇺🇸 USD</p>
                <hr className="my-2"/>
                <p className="hover:text-blue-500 cursor-pointer">English</p>
                <p className="hover:text-blue-500 cursor-pointer">Hindi</p>
              </div>
            )}
          </div>

          {/* 🔐 Auth */}
          <div className="relative" ref={dropdownRef}>
            {!user ? (
              <button
                onClick={handleLogin}
                className="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded-lg text-sm font-semibold shadow-md"
              >
                Login / Create Account
              </button>
            ) : (
              <div
                onClick={() => setOpen(!open)}
                className="flex items-center gap-2 cursor-pointer"
              >
                <img
                  src={user.photoURL}
                  alt="user"
                  className="w-9 h-9 rounded-full border"
                />
                <span className="hidden md:block text-sm">{user.displayName}</span>

                {open && (
                  <div className="absolute right-0 mt-3 w-52 bg-white text-black rounded-xl shadow-xl p-4 animate-fadeIn">
                    <p className="text-xs text-gray-500 mb-2">{user.email}</p>

                    <button
                      onClick={() => navigate("/hotels")}
                      className="block w-full text-left hover:text-blue-500 mb-2"
                    >
                      Hotels
                    </button>

                    <button
                      onClick={() => navigate("/mytrips")}
                      className="block w-full text-left hover:text-blue-500 mb-2"
                    >
                      My Trips
                    </button>

                    <button
                      onClick={() => navigate("/wishlist")}
                      className="block w-full text-left hover:text-blue-500 mb-2"
                    >
                      Wishlist
                    </button>

                    <hr className="my-2"/>

                    <button
                      onClick={handleLogout}
                      className="block w-full text-left text-red-500"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* 📱 Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setMenuOpen(!menuOpen)}>☰</button>
          </div>
        </div>
      </div>

      {/* 📱 Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#1e293b] text-white p-4 space-y-3 animate-fadeIn">
          <p onClick={() => navigate("/")}>Home</p>
          <p onClick={() => navigate("/hotels")}>Hotels</p>
          <p onClick={() => navigate("/mytrips")}>My Trips</p>
          <p onClick={() => navigate("/wishlist")}>Wishlist</p>
        </div>
      )}
    </nav>
  );
};

export default Navbar;