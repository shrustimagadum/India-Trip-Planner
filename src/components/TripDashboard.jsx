
import { motion } from "framer-motion";

const TripDashboard = ({ tripData, itinerary }) => {
  const totalPlaces =
    itinerary?.days?.reduce(
      (acc, day) => acc + (day.places?.length || 0),
      0
    ) || 0;

  const progress =
    Math.min(
      100,
      Math.round((totalPlaces / 15) * 100)
    );

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      className="
        grid
        grid-cols-2
        md:grid-cols-5
        gap-5
        mb-10
      "
    >
      <div className="rounded-3xl bg-white/5 p-6 border border-white/10">
        <p className="text-gray-400">Places</p>
        <h2 className="text-3xl font-bold text-white">
          {totalPlaces}
        </h2>
      </div>

      <div className="rounded-3xl bg-white/5 p-6 border border-white/10">
        <p className="text-gray-400">Days</p>
        <h2 className="text-3xl font-bold text-white">
          {tripData?.duration}
        </h2>
      </div>

      <div className="rounded-3xl bg-white/5 p-6 border border-white/10">
        <p className="text-gray-400">Budget</p>
        <h2 className="text-3xl font-bold text-green-400">
          {tripData?.budget}
        </h2>
      </div>

      <div className="rounded-3xl bg-white/5 p-6 border border-white/10">
        <p className="text-gray-400">Transport</p>
        <h2 className="text-2xl text-cyan-400">
          {tripData?.travelMode}
        </h2>
      </div>

      <div className="rounded-3xl bg-white/5 p-6 border border-white/10">
        <p className="text-gray-400 mb-2">
          Trip Progress
        </p>

        <div className="h-3 bg-black/30 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-cyan-500 to-violet-500"
            style={{
              width: `${progress}%`,
            }}
          />
        </div>

        <p className="text-white mt-2">
          {progress}%
        </p>
      </div>
    </motion.div>
  );
};

export default TripDashboard;