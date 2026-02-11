import { motion } from "framer-motion";
import {
  FaTrain,
  FaClock,
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaRoute,
  FaUtensils,
  FaArrowRight,
} from "react-icons/fa";
import { HiSignal } from "react-icons/hi2";
import { MdSpeed, MdTimer } from "react-icons/md";
import JourneyProgress from "./JourneyProgress";
import LocationInfo from "./LocationInfo";
import NextStoppage from "./NextStoppage";
import StationTimeline from "./StationTimeline";

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } },
};
const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function TrainStatus({ data }) {
  if (!data) return null;

  const {
    train_name, train_number, source, destination,
    source_stn_name, dest_stn_name, run_days,
    journey_time, train_start_date, std, pantry_available,
    is_run_day, delay, distance_from_source, total_distance,
    avg_speed, current_station_code, current_station_name,
    status, eta, etd, ahead_distance_text, status_as_of,
    platform_number, update_time, bubble_message,
    next_stoppage_info, current_location_info,
    previous_stations, upcoming_stations, disclaimer,
  } = data;

  const runDaysList = typeof run_days === "string" ? run_days.split(",") : run_days || [];
  const allDays = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];

  const formatJourneyTime = (mins) => {
    if (!mins) return "—";
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    return `${h}h ${m}m`;
  };

  const getDelayColor = (d) => {
    if (!d || d === 0) return "text-emerald-400";
    if (d <= 10) return "text-yellow-400";
    if (d <= 30) return "text-amber-400";
    return "text-red-400";
  };

  const getDelayText = (d) => {
    if (!d || d === 0) return "On Time";
    return `${d} min late`;
  };

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="mt-5 sm:mt-8 space-y-4 sm:space-y-5">
      {/* ─── Train Identity Card ───────────────────────────────── */}
      <motion.div variants={item} className="glass glow p-4 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 sm:gap-4">
          <div className="flex items-start gap-3 sm:gap-4">
            <motion.div
              className="w-11 h-11 sm:w-14 sm:h-14 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/20 shrink-0"
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              <FaTrain className="text-lg sm:text-2xl text-white" />
            </motion.div>
            <div>
              <h2 className="text-lg sm:text-2xl font-bold text-white">{train_name}</h2>
              <p className="text-gray-400 font-mono text-xs sm:text-sm">#{train_number}</p>
              <div className="flex items-center gap-1.5 sm:gap-2 mt-1 text-xs sm:text-sm text-gray-300 flex-wrap">
                <span className="font-semibold text-cyan-400">{source_stn_name || source}</span>
                <FaArrowRight className="text-[10px] text-gray-500" />
                <span className="font-semibold text-cyan-400">{dest_stn_name || destination}</span>
              </div>
            </div>
          </div>
          <div className="flex flex-row sm:flex-col items-center sm:items-end gap-2">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10"
            >
              <motion.div
                className={`w-2.5 h-2.5 rounded-full ${delay === 0 ? "bg-emerald-400" : "bg-amber-400"}`}
                animate={{ opacity: [1, 0.3, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
              <span className={`font-semibold ${getDelayColor(delay)}`}>
                {getDelayText(delay)}
              </span>
            </motion.div>
            {status_as_of && <span className="text-[11px] text-gray-500">{status_as_of}</span>}
          </div>
        </div>

        {/* Status details grid */}
        <div className="mt-4 sm:mt-5 grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
          <InfoCard icon={<FaMapMarkerAlt />} label="Current Station" value={current_station_name || "—"} sub={current_station_code} color="text-cyan-400" />
          <InfoCard icon={<FaClock />} label="ETA / ETD" value={`${eta || "—"} / ${etd || "—"}`} color="text-blue-400" />
          <InfoCard icon={<MdSpeed />} label="Avg Speed" value={avg_speed ? `${avg_speed} km/h` : "—"} color="text-purple-400" />
          <InfoCard icon={<MdTimer />} label="Journey Time" value={formatJourneyTime(journey_time)} color="text-indigo-400" />
        </div>
        <div className="mt-2 sm:mt-3 grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
          <InfoCard icon={<FaCalendarAlt />} label="Start Date" value={train_start_date || "—"} color="text-teal-400" />
          <InfoCard icon={<FaRoute />} label="Ahead Distance" value={ahead_distance_text || "—"} color="text-orange-400" />
          <InfoCard icon={<HiSignal />} label="Platform" value={platform_number ? `PF ${platform_number}` : "—"} color="text-pink-400" />
          <InfoCard icon={<FaUtensils />} label="Pantry" value={pantry_available ? "Available" : "Not Available"} color="text-yellow-400" />
        </div>

        {/* Run days */}
        {runDaysList.length > 0 && (
          <div className="mt-5 flex items-center gap-3 flex-wrap">
            <FaCalendarAlt className="text-gray-500" />
            <span className="text-xs text-gray-500 mr-1">Runs on:</span>
            {allDays.map((day) => {
              const isActive = runDaysList.some((d) => d.trim().toUpperCase() === day);
              return (
                <span key={day} className={`text-xs px-2.5 py-1 rounded-md font-medium ${isActive ? "bg-blue-500/20 text-blue-300 border border-blue-500/30" : "bg-white/5 text-gray-600 border border-white/5"}`}>
                  {day}
                </span>
              );
            })}
            {is_run_day && (
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 ml-1">
                RUNNING TODAY
              </span>
            )}
          </div>
        )}
      </motion.div>

      {/* ─── Journey Progress ──────────────────────────────────── */}
      {total_distance > 0 && (
        <motion.div variants={item}>
          <JourneyProgress distanceCovered={distance_from_source} totalDistance={total_distance} source={source_stn_name || source} destination={dest_stn_name || destination} />
        </motion.div>
      )}

      {/* ─── Location Info + Next Stoppage ─────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {current_location_info && current_location_info.length > 0 && (
          <motion.div variants={item}>
            <LocationInfo info={current_location_info} />
          </motion.div>
        )}
        {next_stoppage_info && (
          <motion.div variants={item}>
            <NextStoppage info={next_stoppage_info} bubbleMessage={bubble_message} />
          </motion.div>
        )}
      </div>

      {/* ─── Previous Stations ─────────────────────────────────── */}
      {previous_stations && previous_stations.length > 0 && (
        <motion.div variants={item}>
          <StationTimeline title="Stations Covered" stations={previous_stations} type="previous" currentStationCode={current_station_code} />
        </motion.div>
      )}

      {/* ─── Upcoming Stations ─────────────────────────────────── */}
      {upcoming_stations && upcoming_stations.length > 0 && (
        <motion.div variants={item}>
          <StationTimeline title="Upcoming Stations" stations={upcoming_stations} type="upcoming" currentStationCode={current_station_code} />
        </motion.div>
      )}

      {/* ─── Disclaimer ────────────────────────────────────────── */}
      {disclaimer && (
        <motion.div variants={item} className="text-[11px] text-gray-500/60 text-center px-4 pb-6">
          {disclaimer}
        </motion.div>
      )}
    </motion.div>
  );
}

function InfoCard({ icon, label, value, sub, color }) {
  return (
    <motion.div whileHover={{ scale: 1.02 }} className="glass-card p-2.5 sm:p-3.5 flex items-start gap-2 sm:gap-3">
      <div className={`text-base sm:text-lg mt-0.5 ${color} shrink-0`}>{icon}</div>
      <div className="min-w-0">
        <p className="text-[9px] sm:text-[10px] text-gray-500 uppercase tracking-wider">{label}</p>
        <p className="text-xs sm:text-sm font-semibold text-gray-200 truncate">{value || "—"}</p>
        {sub && <p className="text-[10px] text-gray-500 font-mono">{sub}</p>}
      </div>
    </motion.div>
  );
}
