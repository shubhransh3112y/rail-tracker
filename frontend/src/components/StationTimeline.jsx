import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaCircle, FaTrain, FaMapMarkerAlt, FaChevronDown, FaChevronUp, FaStar } from "react-icons/fa";
import { MdRestaurant } from "react-icons/md";

export default function StationTimeline({ title, stations, type, currentStationCode }) {
  const [expanded, setExpanded] = useState(type === "upcoming");
  const [showNonStops, setShowNonStops] = useState({});

  const toggleNonStops = (idx) => {
    setShowNonStops((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const isPrevious = type === "previous";

  const getDelayColor = (d) => {
    if (!d || d === 0) return "text-emerald-400";
    if (d <= 10) return "text-yellow-400";
    if (d <= 30) return "text-amber-400";
    return "text-red-400";
  };

  const getDelayText = (d) => {
    if (d === undefined || d === null) return "—";
    if (d === 0) return "On Time";
    return `${d}m late`;
  };

  const getRatingStars = (rating) => {
    if (!rating) return null;
    const maxStars = 10;
    return (
      <div className="flex items-center gap-0.5" title={`Punctuality: ${rating}/${maxStars}`}>
        {[...Array(5)].map((_, i) => (
          <FaStar
            key={i}
            className={`text-[7px] ${i < Math.round(rating / 2) ? "text-amber-400" : "text-gray-600"}`}
          />
        ))}
        <span className="text-[9px] text-gray-500 ml-1">{rating}/10</span>
      </div>
    );
  };

  // Filter out empty placeholder stations (si_no === 0)
  const validStations = stations.filter((s) => s.si_no !== 0 && s.station_code);

  return (
    <div className="glass p-3 sm:p-5">
      {/* Header - clickable to expand/collapse */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-between mb-1"
      >
        <h3 className="text-sm font-semibold text-gray-300 flex items-center gap-2">
          <FaMapMarkerAlt className={isPrevious ? "text-emerald-400" : "text-blue-400"} />
          {title}
          <span className="text-xs font-normal text-gray-500">({validStations.length} stops)</span>
        </h3>
        <motion.div animate={{ rotate: expanded ? 180 : 0 }} transition={{ duration: 0.2 }}>
          <FaChevronDown className="text-gray-500 text-xs" />
        </motion.div>
      </button>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="pt-4">
              {validStations.map((station, idx) => {
                const isFirst = idx === 0;
                const isLast = idx === validStations.length - 1;
                const hasNonStops = station.non_stops && station.non_stops.length > 0;
                const nonStopsVisible = showNonStops[idx];

                return (
                  <motion.div
                    key={station.si_no || idx}
                    initial={{ opacity: 0, x: -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: idx * 0.04 }}
                    className="relative flex gap-2 sm:gap-3 pb-3 sm:pb-4 last:pb-0"
                  >
                    {/* Timeline column */}
                    <div className="flex flex-col items-center w-6 shrink-0">
                      <div className="relative z-10">
                        {isFirst || isLast ? (
                          <div className={`w-6 h-6 rounded-full flex items-center justify-center border-2 ${isPrevious ? "bg-emerald-500/20 border-emerald-400" : "bg-blue-500/20 border-blue-400"}`}>
                            <FaCircle className={`text-[5px] ${isPrevious ? "text-emerald-400" : "text-blue-400"}`} />
                          </div>
                        ) : (
                          <div className={`w-4 h-4 rounded-full flex items-center justify-center border-2 mt-1 ${isPrevious ? "bg-emerald-500/15 border-emerald-500/50" : "bg-white/5 border-gray-600"}`}>
                            <FaCircle className={`text-[3px] ${isPrevious ? "text-emerald-400/70" : "text-gray-500"}`} />
                          </div>
                        )}
                      </div>
                      {!isLast && (
                        <div className={`w-[2px] flex-1 mt-1 ${isPrevious ? "bg-emerald-500/30" : "bg-gray-700/50"}`} />
                      )}
                    </div>

                    {/* Station card */}
                    <motion.div whileHover={{ x: 3 }} className="flex-1 glass-card p-2.5 sm:p-3 -mt-1">
                      {/* Top row: name + code + badges */}
                      <div className="flex flex-col gap-1.5">
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-semibold text-white text-sm">
                              {station.station_name}
                            </span>
                            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/5 text-gray-400">
                              {station.station_code}
                            </span>
                            {station.stoppage_number && (
                              <span className="text-[9px] text-gray-500">
                                Stop #{station.stoppage_number}
                              </span>
                            )}
                            {station.food_available && (
                              <MdRestaurant className="text-xs text-orange-400" title="Food available" />
                            )}
                          </div>
                          <div className="flex items-center gap-3 mt-1 text-[11px] text-gray-500 flex-wrap">
                            <span>{station.distance_from_source} km</span>
                            {station.halt > 0 && (
                              <>
                                <span>•</span>
                                <span>Halt: {station.halt}m</span>
                              </>
                            )}
                            {station.platform_number > 0 && (
                              <>
                                <span>•</span>
                                <span className="text-pink-400/80">PF {station.platform_number}</span>
                              </>
                            )}
                            {station.distance_from_current_station_txt && (
                              <>
                                <span>•</span>
                                <span className="text-cyan-400/70">{station.distance_from_current_station_txt}</span>
                              </>
                            )}
                          </div>
                          {/* On-time rating */}
                          {station.on_time_rating > 0 && (
                            <div className="mt-1">{getRatingStars(station.on_time_rating)}</div>
                          )}
                        </div>

                        {/* Time columns */}
                        <div className="flex items-start gap-2 sm:gap-3 text-[10px] sm:text-xs shrink-0 mt-2 pt-2 border-t border-white/5">
                          <div>
                            <p className="text-[9px] text-gray-500 uppercase">Sch Arr</p>
                            <p className="font-mono text-gray-400">{station.sta || "—"}</p>
                            {station.eta && station.eta !== station.sta && (
                              <p className="font-mono text-blue-400 text-[11px]">→ {station.eta}</p>
                            )}
                          </div>
                          <div>
                            <p className="text-[9px] text-gray-500 uppercase">Sch Dep</p>
                            <p className="font-mono text-gray-400">{station.std || "—"}</p>
                            {station.etd && station.etd !== station.std && (
                              <p className="font-mono text-blue-400 text-[11px]">→ {station.etd}</p>
                            )}
                          </div>
                          <div>
                            <p className="text-[9px] text-gray-500 uppercase">Delay</p>
                            <p className={`font-mono font-semibold ${getDelayColor(station.arrival_delay)}`}>
                              {getDelayText(station.arrival_delay)}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Non-stop stations toggle */}
                      {hasNonStops && (
                        <div className="mt-2">
                          <button
                            onClick={() => toggleNonStops(idx)}
                            className="flex items-center gap-1 text-[10px] text-gray-500 hover:text-gray-300 transition-colors"
                          >
                            {nonStopsVisible ? <FaChevronUp className="text-[8px]" /> : <FaChevronDown className="text-[8px]" />}
                            {station.non_stops.length} non-stop station{station.non_stops.length > 1 ? "s" : ""}
                          </button>
                          <AnimatePresence>
                            {nonStopsVisible && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.2 }}
                                className="overflow-hidden"
                              >
                                <div className="mt-2 ml-2 pl-3 border-l border-dashed border-gray-700 space-y-1">
                                  {station.non_stops.map((ns) => (
                                    <div key={ns.si_no} className="flex items-center justify-between text-[10px] text-gray-500 py-0.5">
                                      <span>
                                        <span className="text-gray-400">{ns.station_name}</span>
                                        {" "}
                                        <span className="font-mono text-gray-600">({ns.station_code})</span>
                                      </span>
                                      <span className="text-gray-600">{ns.distance_from_source} km</span>
                                    </div>
                                  ))}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      )}
                    </motion.div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
