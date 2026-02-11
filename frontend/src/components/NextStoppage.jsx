import { motion } from "framer-motion";
import { FaArrowRight, FaTrain } from "react-icons/fa";
import { MdAccessTimeFilled } from "react-icons/md";

export default function NextStoppage({ info, bubbleMessage }) {
  return (
    <div className="glass p-3 sm:p-5 h-full flex flex-col">
      <h3 className="text-sm font-semibold text-gray-300 mb-4">Next Stoppage</h3>

      {/* Main next stop card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex-1 flex flex-col items-center justify-center p-4 sm:p-6 rounded-xl bg-gradient-to-br from-blue-500/10 to-indigo-500/10 border border-blue-500/20"
      >
        <motion.div
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center mb-3"
        >
          <FaTrain className="text-xl text-blue-400" />
        </motion.div>

        <p className="text-[11px] text-gray-500 uppercase tracking-widest mb-1">
          {info.next_stoppage_title || "Next:"}
        </p>
        <h4 className="text-lg sm:text-xl font-bold text-white text-center">
          {info.next_stoppage}
        </h4>

        <div className="flex items-center gap-2 mt-3">
          <MdAccessTimeFilled className="text-amber-400" />
          <span className="text-sm font-semibold text-amber-300">
            {info.next_stoppage_time_diff}
          </span>
        </div>

        {info.next_stoppage_delay > 0 && (
          <span className="mt-2 text-xs px-3 py-1 rounded-full bg-amber-500/15 text-amber-400 border border-amber-500/20">
            Expected delay: {info.next_stoppage_delay} min
          </span>
        )}
        {info.next_stoppage_delay === 0 && (
          <span className="mt-2 text-xs px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/20">
            On Time
          </span>
        )}
      </motion.div>

      {/* Bubble message */}
      {bubbleMessage && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-3 flex items-center gap-3 p-3 rounded-lg bg-white/5 border border-white/10"
        >
          <FaArrowRight className="text-xs text-blue-400 shrink-0" />
          <div>
            <p className="text-xs text-gray-300">
              {bubbleMessage.message_type}{" "}
              <span className="font-semibold text-white">{bubbleMessage.station_name}</span>
            </p>
            <p className="text-[10px] text-gray-500">{bubbleMessage.station_time}</p>
          </div>
        </motion.div>
      )}
    </div>
  );
}
