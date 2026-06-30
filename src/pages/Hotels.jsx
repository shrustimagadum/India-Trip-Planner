import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { auth } from "../firebase";

// SVG Icons matching the design
const WifiIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M8.117 16.646A10.142 10.142 0 0112 16c1.398 0 2.72.281 3.926.793M3.055 11c3.228-2.617 7.747-3.09 11.44-.793M.5 7.75C5.02 3.824 11.97 3.824 16.5 7.75M12 21a1 1 0 100-2 1 1 0 000 2z" />
  </svg>
);

const GymIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
  </svg>
);

const BarIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14M4 5h16l-2 8H6L4 5z" />
  </svg>
);

const ParkingIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M8 7h4a3 3 0 110 6H8v5M8 7v6h4" />
  </svg>
);

const PoolIcon = () => (
  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
  </svg>
);

const SearchIcon = () => (
  <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
  </svg>
);

const FilterIcon = () => (
  <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
  </svg>
);

const HeartIcon = ({ filled, onClick }) => (
  <button
    onClick={onClick}
    className="p-2 rounded-full bg-white/90 hover:bg-white text-gray-700 shadow-md transition-all duration-200"
  >
    <svg
      className={`w-4 h-4 ${filled ? "fill-red-500 text-red-500" : "text-gray-600"}`}
      fill={filled ? "currentColor" : "none"}
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
    </svg>
  </button>
);

const StarIcon = () => (
  <svg className="w-4 h-4 text-yellow-400 fill-yellow-400" viewBox="0 0 20 20">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
);

const Hotels = () => {
  const API_KEY = import.meta.env.VITE_UNSPLASH_KEY;
  const [activeTab, setActiveTab] = useState("Hotels"); // Hotels, Flats, Resorts
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedHotel, setSelectedHotel] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [activeRoomImage, setActiveRoomImage] = useState(0);
  const [hotelsList, setHotelsList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  // Pre-configured Luxury Hotels across popular Indian destinations
  const defaultHotels = [
    {
      id: 1,
      name: "Luxury Palace Resort",
      city: "Goa",
      type: "Hotels",
      price: "$400",
      rating: 5.0,
      reviews: "545",
      image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=1000",
      gallery: [
        "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=1000",
        "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1000",
        "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=1000",
        "https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=1000",
      ],
      description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eu tincidunt nunc cras integer magna sapien, id egestas. Amet facilisis ac in nunc sed convallis aenean mattis sit. Lacus dolor, integer vel suspendisse cum pellentesque ornare quis. Mattis ut viverra purus leo elit, et.",
      facilities: ["wifi", "gym", "bar", "parking", "pool"],
      popular: true,
    },
    {
      id: 2,
      name: "Hotel Grand Vista",
      city: "Udaipur",
      type: "Hotels",
      price: "$300",
      rating: 4.8,
      reviews: "154",
      image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=1000",
      gallery: [
        "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=1000",
        "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1000",
        "https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=1000",
        "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=1000",
      ],
      description: "Overlooking the gorgeous serene lakes of Udaipur, Hotel Grand Vista offers an unparalleled boutique luxury experience with heritage architecture coupled with modern amenities.",
      facilities: ["wifi", "gym", "parking", "pool"],
      popular: true,
    },
    {
      id: 3,
      name: "The Oberoi Cecil",
      city: "Shimla",
      type: "Resorts",
      price: "$350",
      rating: 4.9,
      reviews: "320",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1000",
      gallery: [
        "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1000",
        "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=1000",
        "https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=1000",
        "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=1000",
      ],
      description: "Nestled high in the Himalayan range, The Oberoi Cecil is a heritage grand resort featuring fine dining, wooden classic architecture, cozy fireplaces, and breathtaking mountain views.",
      facilities: ["wifi", "gym", "bar", "parking"],
      popular: false,
    },
    {
      id: 4,
      name: "Taj Exotica Resort & Spa",
      city: "Goa",
      type: "Resorts",
      price: "$480",
      rating: 5.0,
      reviews: "980",
      image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=1000",
      gallery: [
        "https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=1000",
        "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1000",
        "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=1000",
        "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=1000",
      ],
      description: "Spread over 56 acres of manicured lush gardens along the Arabian Sea, this Mediterranean style resort provides the ultimate relaxing getaway in clean private sands.",
      facilities: ["wifi", "gym", "bar", "parking", "pool"],
      popular: true,
    },
    {
      id: 5,
      name: "Vedic Heights Flat & Suite",
      city: "Mumbai",
      type: "Flats",
      price: "$180",
      rating: 4.6,
      reviews: "88",
      image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=1000",
      gallery: [
        "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=1000",
        "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1000",
        "https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=1000",
      ],
      description: "Modern high-rise penthouse flat in central Mumbai, showcasing skyline views, standard self-cooking kitchen, high-speed Wi-Fi, and absolute privacy.",
      facilities: ["wifi", "parking"],
      popular: false,
    },
  ];

  useEffect(() => {
    // Populate standard listing
    setHotelsList(defaultHotels);
    setSelectedHotel(defaultHotels[0]);
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) {
      setHotelsList(defaultHotels);
      return;
    }

    setLoading(true);
    try {
      // 1. Filter default list first
      const localFiltered = defaultHotels.filter(
        (h) =>
          h.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
          h.name.toLowerCase().includes(searchQuery.toLowerCase())
      );

      // 2. Fetch fresh hotel images from Unsplash to build dynamic search results if wanted
      const response = await fetch(
        `https://api.unsplash.com/search/photos?query=${encodeURIComponent(
          searchQuery
        )} luxury hotel resort room&client_id=${API_KEY}&per_page=6`
      );
      const data = await response.json();

      if (data.results && data.results.length > 0) {
        const dynamicHotels = data.results.map((img, index) => {
          const names = [
            "Heritage Palace Mansion",
            "Ocean View Retreat",
            "Mountain Peak Lodge",
            "Royal Orchid Villa",
            "Capital Grand Stay",
            "Elite Haven Suite",
          ];
          const priceRange = ["$220", "$310", "$450", "$190", "$280", "$520"];
          const ratings = [4.7, 4.8, 5.0, 4.6, 4.9, 5.0];
          const reviewsCount = ["112", "230", "510", "64", "190", "870"];

          return {
            id: `dyn-${index}`,
            name: `${searchQuery} ${names[index % names.length]}`,
            city: searchQuery,
            type: index % 3 === 0 ? "Resorts" : index % 3 === 1 ? "Flats" : "Hotels",
            price: priceRange[index % priceRange.length],
            rating: ratings[index % ratings.length],
            reviews: reviewsCount[index % reviewsCount.length],
            image: img.urls.regular,
            gallery: [
              img.urls.regular,
              data.results[(index + 1) % data.results.length].urls.regular,
              data.results[(index + 2) % data.results.length].urls.regular,
              "https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=1000",
            ],
            description: `Experience the finest luxury accommodations in the heart of ${searchQuery}. Our premium suite offers handpicked decor, breathtaking viewpoints, and 24/7 client service to ensure your stay is magical.`,
            facilities: ["wifi", "gym", "bar", "parking", "pool"].slice(0, 3 + (index % 3)),
            popular: index % 2 === 0,
          };
        });

        // Combine local results with dynamic results
        const combined = [...localFiltered, ...dynamicHotels];
        // Remove duplicates if any by name
        const uniqueHotels = Array.from(new Set(combined.map((a) => a.name))).map((name) => {
          return combined.find((a) => a.name === name);
        });

        setHotelsList(uniqueHotels);
        if (uniqueHotels.length > 0) {
          setSelectedHotel(uniqueHotels[0]);
        }
      } else {
        setHotelsList(localFiltered);
        if (localFiltered.length > 0) {
          setSelectedHotel(localFiltered[0]);
        }
      }
    } catch (err) {
      console.error("Error searching hotels:", err);
    } finally {
      setLoading(false);
    }
  };

  const toggleFavorite = (hotelId, e) => {
    e.stopPropagation();
    if (favorites.includes(hotelId)) {
      setFavorites(favorites.filter((id) => id !== hotelId));
    } else {
      setFavorites([...favorites, hotelId]);
    }
  };

  const handleBookNow = () => {
    setBookingConfirmed(true);
    setTimeout(() => {
      setBookingConfirmed(false);
    }, 4000);
  };

  // Filter list by Tab selection
  const filteredHotels = hotelsList.filter((h) => h.type === activeTab);
  const popularHotels = filteredHotels.filter((h) => h.popular);
  const nearbyHotels = filteredHotels.filter((h) => !h.popular);

  return (
    <div className="min-h-screen text-white bg-[#0b0c0e] px-4 py-8 relative">
      {/* Background Orbs */}
      <div className="absolute top-10 left-10 w-80 h-80 bg-purple-600/10 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-cyan-600/10 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-8 relative z-10 pt-4">
        
        {/* LEFT COLUMN: Hotel Directory */}
        <div className="lg:col-span-7 flex flex-col space-y-6">
          
          {/* Header */}
          <div className="flex justify-between items-center">
            <div>
              <p className="text-gray-400 text-sm tracking-wide">Find a perfect</p>
              <h1 className="text-4xl font-extrabold tracking-wide mt-1 bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent">
                Hotel for you
              </h1>
              <div className="flex items-center gap-1.5 mt-2 text-purple-400 font-semibold text-xs uppercase tracking-wider">
                <span>📍</span> India
              </div>
            </div>
            {auth.currentUser && (
              <img
                src={auth.currentUser.photoURL || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100"}
                alt="Profile"
                className="w-11 h-11 rounded-full border border-purple-500/30 object-cover shadow-lg"
              />
            )}
          </div>

          {/* Search bar & Filter */}
          <form onSubmit={handleSearch} className="flex gap-3">
            <div className="relative flex-1">
              <span className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
                <SearchIcon />
              </span>
              <input
                type="text"
                placeholder="Search Hotel by city or name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-14 pl-12 pr-4 rounded-2xl bg-white/5 border border-white/10 text-white outline-none focus:ring-2 focus:ring-purple-500/50 transition duration-300 placeholder-gray-500"
              />
            </div>
            <button
              type="submit"
              className="w-14 h-14 rounded-2xl bg-purple-600 hover:bg-purple-700 flex items-center justify-center shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
            >
              <FilterIcon />
            </button>
          </form>

          {/* Tabs */}
          <div className="flex gap-3 bg-white/5 p-1 rounded-2xl border border-white/5 w-fit">
            {["Hotels", "Flats", "Resorts"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-300 ${
                  activeTab === tab
                    ? "bg-purple-600 text-white shadow-lg shadow-purple-600/30"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="py-20 flex flex-col items-center justify-center space-y-4">
              <div className="w-8 h-8 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
              <p className="text-gray-400 text-sm">Searching premium listings...</p>
            </div>
          ) : (
            <>
              {/* Most Popular Section */}
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h2 className="text-lg font-bold tracking-wide">Most Popular</h2>
                  <span className="text-xs text-purple-400 hover:underline cursor-pointer flex items-center gap-1">
                    See all <span>&gt;</span>
                  </span>
                </div>

                <div className="flex gap-5 overflow-x-auto pb-4 scrollbar-hide no-scrollbar scroll-smooth">
                  {popularHotels.length > 0 ? (
                    popularHotels.map((hotel) => (
                      <motion.div
                        key={hotel.id}
                        onClick={() => {
                          setSelectedHotel(hotel);
                          setActiveRoomImage(0);
                        }}
                        whileHover={{ y: -4 }}
                        className={`min-w-[240px] w-[240px] rounded-3xl overflow-hidden cursor-pointer relative border transition-all duration-300 ${
                          selectedHotel?.id === hotel.id
                            ? "border-purple-500/50 bg-[#16171b] shadow-xl"
                            : "border-white/5 bg-[#121316]/50 hover:bg-[#121316]/80"
                        }`}
                      >
                        <div className="relative h-[210px] w-full">
                          <img
                            src={hotel.image}
                            alt={hotel.name}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute top-3 right-3">
                            <HeartIcon
                              filled={favorites.includes(hotel.id)}
                              onClick={(e) => toggleFavorite(hotel.id, e)}
                            />
                          </div>
                        </div>
                        <div className="p-4 space-y-2">
                          <h3 className="font-bold text-sm truncate">{hotel.name}</h3>
                          <div className="flex justify-between items-center mt-1">
                            <div className="flex items-center gap-1 text-xs text-gray-400">
                              <StarIcon />
                              <span className="font-semibold text-white">{hotel.rating.toFixed(1)}</span>
                              <span>({hotel.reviews})</span>
                            </div>
                            <div className="text-right">
                              <span className="text-sm font-extrabold text-purple-400">{hotel.price}</span>
                              <span className="text-[10px] text-gray-500 block">per night</span>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))
                  ) : (
                    <div className="py-8 text-gray-500 text-sm">No popular {activeTab.toLowerCase()} found in this location.</div>
                  )}
                </div>
              </div>

              {/* Nearby you Section */}
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <h2 className="text-lg font-bold tracking-wide">Nearby you</h2>
                  <span className="text-xs text-purple-400 hover:underline cursor-pointer flex items-center gap-1">
                    See all <span>&gt;</span>
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {nearbyHotels.length > 0 ? (
                    nearbyHotels.map((hotel) => (
                      <motion.div
                        key={hotel.id}
                        onClick={() => {
                          setSelectedHotel(hotel);
                          setActiveRoomImage(0);
                        }}
                        whileHover={{ scale: 1.02 }}
                        className={`rounded-2xl overflow-hidden cursor-pointer border flex flex-col transition-all duration-300 ${
                          selectedHotel?.id === hotel.id
                            ? "border-purple-500/50 bg-[#16171b]"
                            : "border-white/5 bg-[#121316]/50 hover:bg-[#121316]/80"
                        }`}
                      >
                        <div className="relative h-[120px] w-full">
                          <img
                            src={hotel.image}
                            alt={hotel.name}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute top-2 right-2">
                            <HeartIcon
                              filled={favorites.includes(hotel.id)}
                              onClick={(e) => toggleFavorite(hotel.id, e)}
                            />
                          </div>
                        </div>
                        <div className="p-3 flex-1 flex flex-col justify-between">
                          <h3 className="font-bold text-xs truncate">{hotel.name}</h3>
                          <div className="flex justify-between items-center mt-2">
                            <div className="flex items-center gap-1 text-[10px] text-gray-400">
                              <StarIcon />
                              <span className="font-bold text-white">{hotel.rating.toFixed(1)}</span>
                            </div>
                            <span className="text-xs font-bold text-purple-400">{hotel.price}</span>
                          </div>
                        </div>
                      </motion.div>
                    ))
                  ) : (
                    <div className="col-span-2 py-8 text-center text-gray-500 text-sm">
                      All properties displayed in popular search. Try searching another city like 'Goa' or 'Udaipur'.
                    </div>
                  )}
                </div>
              </div>
            </>
          )}

        </div>

        {/* RIGHT COLUMN: Hotel Details view */}
        <div className="lg:col-span-5">
          <AnimatePresence mode="wait">
            {selectedHotel ? (
              <motion.div
                key={selectedHotel.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="rounded-[40px] bg-[#121316] border border-white/5 overflow-hidden shadow-2xl p-4 flex flex-col space-y-5 sticky top-24"
              >
                {/* Main Premium Room Image */}
                <div className="relative h-[310px] rounded-[32px] overflow-hidden group">
                  <img
                    src={selectedHotel.gallery[activeRoomImage] || selectedHotel.image}
                    alt={selectedHotel.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
                  />
                  <div className="absolute top-4 right-4">
                    <HeartIcon
                      filled={favorites.includes(selectedHotel.id)}
                      onClick={(e) => toggleFavorite(selectedHotel.id, e)}
                    />
                  </div>
                </div>

                {/* Sub-gallery Rooms list */}
                <div className="grid grid-cols-4 gap-3">
                  {selectedHotel.gallery.map((imgUrl, i) => (
                    <div
                      key={i}
                      onClick={() => setActiveRoomImage(i)}
                      className={`relative h-[64px] rounded-2xl overflow-hidden cursor-pointer border-2 transition duration-200 ${
                        activeRoomImage === i ? "border-purple-500 scale-95" : "border-transparent opacity-70 hover:opacity-100"
                      }`}
                    >
                      <img src={imgUrl} alt="room sub" className="w-full h-full object-cover" />
                      {i === 3 && (
                        <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center text-[11px] font-bold">
                          <span>+ 3</span>
                          <span className="text-[8px] text-gray-400">See rooms</span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {/* Title & Info */}
                <div className="space-y-2">
                  <div className="flex justify-between items-start">
                    <h2 className="text-2xl font-extrabold tracking-wide">{selectedHotel.name}</h2>
                    <div className="text-right">
                      <span className="text-xl font-black text-purple-400">{selectedHotel.price}</span>
                      <span className="text-[10px] text-gray-500 block">per night</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 text-sm text-gray-400">
                    <StarIcon />
                    <span className="font-bold text-white text-sm">{selectedHotel.rating.toFixed(1)}</span>
                    <span>({selectedHotel.reviews} reviews)</span>
                  </div>
                </div>

                {/* Facilities */}
                <div className="space-y-2">
                  <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Facilities</h3>
                  <div className="flex gap-3">
                    {selectedHotel.facilities.includes("wifi") && (
                      <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/5 hover:border-purple-500/30 flex items-center justify-center text-gray-300 transition duration-300" title="Free Wi-Fi">
                        <WifiIcon />
                      </div>
                    )}
                    {selectedHotel.facilities.includes("gym") && (
                      <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/5 hover:border-purple-500/30 flex items-center justify-center text-gray-300 transition duration-300" title="Fitness Gym">
                        <GymIcon />
                      </div>
                    )}
                    {selectedHotel.facilities.includes("bar") && (
                      <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/5 hover:border-purple-500/30 flex items-center justify-center text-gray-300 transition duration-300" title="Mini Bar / Cocktails">
                        <BarIcon />
                      </div>
                    )}
                    {selectedHotel.facilities.includes("parking") && (
                      <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/5 hover:border-purple-500/30 flex items-center justify-center text-gray-300 transition duration-300" title="Secure Parking">
                        <ParkingIcon />
                      </div>
                    )}
                    {selectedHotel.facilities.includes("pool") && (
                      <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/5 hover:border-purple-500/30 flex items-center justify-center text-gray-300 transition duration-300" title="Swimming Pool">
                        <PoolIcon />
                      </div>
                    )}
                  </div>
                </div>

                {/* Description */}
                <div className="space-y-2">
                  <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Description</h3>
                  <p className="text-xs text-gray-400 leading-relaxed font-medium">
                    {selectedHotel.description}
                  </p>
                </div>

                {/* Book button */}
                <div className="pt-2">
                  <button
                    onClick={handleBookNow}
                    disabled={bookingConfirmed}
                    className={`w-full py-4 rounded-[20px] font-bold text-sm shadow-xl transition-all duration-300 transform hover:scale-[1.01] active:scale-[0.99] flex items-center justify-center gap-2 ${
                      bookingConfirmed
                        ? "bg-green-500 text-white shadow-green-500/20"
                        : "bg-purple-600 hover:bg-purple-700 text-white shadow-purple-600/20 hover:shadow-purple-600/40"
                    }`}
                  >
                    {bookingConfirmed ? "✓ Booking Success! Enjoy your stay." : "Book Now"}
                  </button>
                </div>
              </motion.div>
            ) : (
              <div className="h-full flex items-center justify-center text-gray-500 italic py-20 border border-dashed border-white/10 rounded-[40px]">
                Select a hotel to see premium details
              </div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
};

export default Hotels;
