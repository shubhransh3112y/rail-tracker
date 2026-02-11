import { motion } from "framer-motion";
import { FaTrain } from "react-icons/fa";

export default function JourneyProgress({ distanceCovered, totalDistance, source, destination }) {
  const pct = Math.min((distanceCovered / totalDistance) * 100, 100);
  const remaining = totalDistance - distanceCovered;

  return (
    <div className="glass p-3 sm:p-5">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-xs sm:text-sm font-semibold text-gray-300">Journey Progress</h3>
        <span className="text-[10px] sm:text-xs text-gray-400">
          {distanceCovered} / {totalDistance} km
        </span>
      </div>

      {/* Progress bar */}
      <div className="relative h-3 bg-white/5 rounded-full overflow-hidden border border-white/10">
        <motion.div
          className="absolute inset-y-0 left-0 bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-400 rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        />
        {/* Train icon on the progress */}
        <motion.div
          className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2"
          initial={{ left: "0%" }}
          animate={{ left: `${pct}%` }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        >
          <div className="w-6 h-6 rounded-full bg-blue-500 border-2 border-white flex items-center justify-center shadow-lg shadow-blue-500/50">
            <FaTrain className="text-[8px] text-white" />
          </div>
        </motion.div>
      </div>

      {/* Source / Destination labels */}
      <div className="flex justify-between mt-2">
        <div className="max-w-[80px] sm:max-w-none">
          <p className="text-[10px] sm:text-[11px] text-gray-400 font-medium truncate">{source}</p>
          <p className="text-[9px] sm:text-[10px] text-gray-500">Origin</p>
        </div>
        <div className="text-center">
          <motion.p
            className="text-base sm:text-lg font-bold text-blue-400"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
          >
            {pct.toFixed(1)}%
          </motion.p>
          <p className="text-[10px] text-gray-500">{remaining} km remaining</p>
        </div>
        <div className="text-right max-w-[80px] sm:max-w-none">
          <p className="text-[10px] sm:text-[11px] text-gray-400 font-medium truncate">{destination}</p>
          <p className="text-[9px] sm:text-[10px] text-gray-500">Destination</p>
        </div>
      </div>
    </div>
  );
}
