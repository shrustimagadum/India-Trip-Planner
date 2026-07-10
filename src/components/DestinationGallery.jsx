import React, { useState } from "react";
import { motion } from "framer-motion";

const DestinationGallery = ({ city, images = [] }) => {
  const [showAll, setShowAll] = useState(false);

  return (
    <section className="mt-14 mb-14">
      <div className="flex items-center justify-between mb-8">
        <div>
          <p className="text-cyan-400 uppercase tracking-[4px] text-sm">
            Discover
          </p>

          <h2 className="text-4xl font-bold text-white">
            Explore {city}
          </h2>
        </div>

        <button
          onClick={() => setShowAll(true)}
          className="
            px-6 py-3
            rounded-full
            bg-white/10
            border border-white/10
            text-white
            hover:bg-white/20
            transition
          "
        >
          View More →
        </button>
      </div>

      {/* Gallery */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {images.slice(0, 6).map((img, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.03 }}
            className="
              relative
              overflow-hidden
              rounded-[30px]
              border border-white/10
              aspect-video
              shadow-lg
            "
          >
            <img
              src={img}
              alt=""
              className="w-full h-full object-cover"
            />
          </motion.div>
        ))}
      </div>

      {/* Modal */}
      {showAll && (
        <div className="fixed inset-0 bg-black/95 z-[9999] p-10 overflow-y-auto">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-4xl text-white font-bold">
              Explore {city}
            </h2>

            <button
              onClick={() => setShowAll(false)}
              className="text-white text-2xl hover:text-cyan-400 transition"
            >
              ✕
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {images.map((img, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.02 }}
                className="relative overflow-hidden rounded-[24px] border border-white/10 aspect-video shadow-md"
              >
                <img
                  src={img}
                  alt=""
                  className="w-full h-full object-cover"
                />
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

export default DestinationGallery;