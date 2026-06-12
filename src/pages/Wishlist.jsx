import React, { useEffect, useState } from "react";
import { db, auth } from "../firebase";
import { onAuthStateChanged } from "firebase/auth";
import { useNavigate, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  collection,
  getDocs,
  deleteDoc,
  doc,
  updateDoc,
} from "firebase/firestore";
import { fetchPlaceImage } from "../api";

function Wishlist() {
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const [editingTripId, setEditingTripId] = useState(null);
  const [editData, setEditData] = useState({
    city: "",
    days: "",
    budget: "",
  });

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setLoading(true);
      if (!user) {
        setTrips([]);
        setLoading(false);
        return;
      }

      try {
        const snapshot = await getDocs(
          collection(db, "users", user.uid, "wishlist")
        );

        const list = await Promise.all(
          snapshot.docs.map(async (docItem) => {
            const data = docItem.data();
            let imageUrl = data.imageUrl;

            // Fetch image only if missing
            if (!imageUrl) {
              const cityName = data.city.split(",")[0].trim();
              imageUrl = await fetchPlaceImage(cityName);

              // Save image to Firestore
              if (imageUrl) {
                await updateDoc(
                  doc(db, "users", user.uid, "wishlist", docItem.id),
                  { imageUrl }
                );
              }
            }

            return {
              id: docItem.id,
              ...data,
              imageUrl,
            };
          })
        );
        setTrips(list);
      } catch (err) {
        console.error("Error fetching wishlist:", err);
      } finally {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  // DELETE
  const handleDelete = async (id) => {
    const user = auth.currentUser;
    if (!window.confirm("Delete this wishlist item?")) return;

    try {
      await deleteDoc(doc(db, "users", user.uid, "wishlist", id));
      setTrips((prev) => prev.filter((trip) => trip.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  // EDIT CLICK
  const handleEditClick = (trip) => {
    setEditingTripId(trip.id);
    setEditData({
      city: trip.city,
      days: trip.days,
      budget: trip.budget,
    });
  };

  // UPDATE
  const handleUpdate = async () => {
    const user = auth.currentUser;
    try {
      const ref = doc(db, "users", user.uid, "wishlist", editingTripId);
      await updateDoc(ref, {
        city: editData.city,
        days: parseInt(editData.days) || editData.days,
        budget: editData.budget,
      });

      setTrips((prev) =>
        prev.map((trip) =>
          trip.id === editingTripId
            ? { ...trip, ...editData, days: parseInt(editData.days) || editData.days }
            : trip
        )
      );
      setEditingTripId(null);
    } catch (err) {
      console.error(err);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } },
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-10">
        <div>
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-cyan-400 transition mb-3"
          >
            ← Back to Home
          </Link>
          <h1 className="text-4xl font-extrabold text-white">
            My Wishlist <span className="text-red-500">❤️</span>
          </h1>
          <p className="text-gray-400 mt-2">
            Your dream destinations saved for later planning
          </p>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center items-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-cyan-400"></div>
        </div>
      ) : trips.length === 0 ? (
        <div className="text-center py-20 rounded-[32px] border border-white/5 bg-white/5 backdrop-blur-xl p-10">
          <p className="text-gray-400 text-lg mb-6">No items in your wishlist yet.</p>
          <Link
            to="/"
            className="px-6 py-3 rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 text-white font-bold hover:scale-105 transition duration-300 inline-block"
          >
            Discover Destinations
          </Link>
        </div>
      ) : (
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="grid md:grid-cols-2 gap-8"
        >
          <AnimatePresence>
            {trips.map((trip) => (
              <motion.div
                key={trip.id}
                variants={cardVariants}
                exit={{ opacity: 0, scale: 0.9 }}
                className="rounded-[32px] overflow-hidden border border-white/10 bg-slate-900/40 backdrop-blur-xl shadow-2xl group flex flex-col justify-between"
              >
                {/* Image Section */}
                <div className="relative h-60 overflow-hidden">
                  <img
                    src={
                      trip.imageUrl ||
                      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
                    }
                    alt={trip.city}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent flex flex-col justify-between p-6">
                    <div className="flex justify-between items-start">
                      <span className="bg-white/10 backdrop-blur-md px-3 py-1 rounded-full text-white text-xs font-semibold uppercase tracking-wide border border-white/15">
                        📅 {trip.days} Days
                      </span>
                      <span className="bg-cyan-500/20 backdrop-blur-md px-3 py-1 rounded-full text-cyan-300 text-xs font-semibold uppercase tracking-wide border border-cyan-400/30 capitalize">
                        💰 {trip.budget} Budget
                      </span>
                    </div>
                    <div>
                      <h3 className="text-white text-3xl font-extrabold tracking-wide">
                        {trip.city.split(",")[0]}
                      </h3>
                      <p className="text-gray-300 text-sm mt-1">{trip.city}</p>
                    </div>
                  </div>
                </div>

                {/* Body & Actions Section */}
                <div className="p-6 bg-slate-950/20 flex flex-col justify-between flex-grow">
                  <div className="flex gap-4">
                    <button
                      onClick={() => handleEditClick(trip)}
                      className="flex-1 py-3 px-4 rounded-2xl bg-white/5 hover:bg-cyan-500/10 hover:border-cyan-500/20 border border-white/10 text-white font-semibold text-sm transition-all duration-300 flex items-center justify-center gap-2"
                    >
                      ✏️ Edit
                    </button>
                    <button
                      onClick={() => handleDelete(trip.id)}
                      className="flex-1 py-3 px-4 rounded-2xl bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-red-400 font-semibold text-sm transition-all duration-300 flex items-center justify-center gap-2"
                    >
                      ❌ Remove
                    </button>
                  </div>

                  {/* Inline Edit Form */}
                  {editingTripId === trip.id && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-6 pt-6 border-t border-white/5 space-y-4"
                    >
                      <div>
                        <label className="text-gray-400 text-xs font-semibold mb-1 block">City Name</label>
                        <input
                          type="text"
                          value={editData.city}
                          onChange={(e) =>
                            setEditData({ ...editData, city: e.target.value })
                          }
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white outline-none focus:ring-2 focus:ring-cyan-500"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="text-gray-400 text-xs font-semibold mb-1 block">Duration (Days)</label>
                          <input
                            type="number"
                            value={editData.days}
                            onChange={(e) =>
                              setEditData({ ...editData, days: e.target.value })
                            }
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white outline-none focus:ring-2 focus:ring-cyan-500"
                          />
                        </div>
                        <div>
                          <label className="text-gray-400 text-xs font-semibold mb-1 block">Budget</label>
                          <select
                            value={editData.budget}
                            onChange={(e) =>
                              setEditData({ ...editData, budget: e.target.value })
                            }
                            className="w-full bg-[#1b1b2f] border border-white/10 rounded-xl px-4 py-2.5 text-white outline-none focus:ring-2 focus:ring-cyan-500"
                          >
                            <option value="low">💸 Low</option>
                            <option value="medium">💰 Medium</option>
                            <option value="luxury">👑 Luxury</option>
                          </select>
                        </div>
                      </div>
                      <div className="flex gap-3">
                        <button
                          onClick={handleUpdate}
                          className="flex-1 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-600 text-white font-bold text-sm transition-all duration-300"
                        >
                          Save Changes
                        </button>
                        <button
                          onClick={() => setEditingTripId(null)}
                          className="flex-1 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-white font-bold text-sm transition-all duration-300"
                        >
                          Cancel
                        </button>
                      </div>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}

export default Wishlist;
