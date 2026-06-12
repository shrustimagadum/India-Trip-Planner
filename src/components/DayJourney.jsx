import { motion } from "framer-motion";
import TimelineCard from "./TimelineCard";

const DayJourney = ({ day, dayNumber }) => {
  const timelineItems =
    day?.places?.map((place, index) => ({
      place,
      activity: day.activities?.[index] || "Explore",
      cost: day.estimated_cost || "5000",
      tip: day.tips?.[index] || day.tips?.[0] || "",
      time: [
        "09:00 AM",
        "12:00 PM",
        "03:00 PM",
        "06:00 PM",
        "09:00 PM",
      ][index] || "Any Time",
    })) || [];

  return (
    <section className="relative py-14">
      {/* Day Title */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="flex justify-center mb-14"
      >
        <div
          className="
            px-10 py-5
            rounded-full
            bg-white/5
            border border-cyan-400/20
            backdrop-blur-2xl
            shadow-[0_0_40px_rgba(0,255,255,0.15)]
          "
        >
          <h1 className="text-white text-4xl font-bold tracking-[5px]">
            DAY {dayNumber}
          </h1>
        </div>
      </motion.div>

      {/* Timeline */}
      <div className="relative max-w-6xl mx-auto">
        {/* Vertical glowing line */}
        <div
          className="
            absolute
            left-[30px]
            top-0
            bottom-0
            w-[4px]
            rounded-full
            bg-gradient-to-b
            from-cyan-400
            via-violet-500
            to-cyan-400
            opacity-70
          "
        />

        {/* Timeline Items */}
        <div className="space-y-14">
          {timelineItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 80 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="relative flex gap-8 items-start"
            >
              {/* Timeline dot */}
              <div className="relative z-20 flex-shrink-0">
                <div
                  className="
                    h-16 w-16
                    rounded-full
                    bg-cyan-400
                    shadow-[0_0_40px_rgba(0,255,255,0.8)]
                    border-[6px]
                    border-slate-900
                    flex
                    items-center
                    justify-center
                    text-3xl
                  "
                >
                  ✈️
                </div>
              </div>

              {/* Card */}
              <div className="flex-1">
                <TimelineCard
                  place={item.place}
                  activity={item.activity}
                  cost={item.cost}
                  tip={item.tip}
                  time={item.time}
                  index={index}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DayJourney;