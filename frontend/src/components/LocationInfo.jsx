import { motion } from "framer-motion";
import { FaMapMarkerAlt, FaCrosshairs, FaCompass, FaRoute } from "react-icons/fa";

const iconMap = {
  1: <FaCrosshairs />,
  2: <FaRoute />,
  3: <FaMapMarkerAlt />,
  4: <FaCompass />,
};

const colorMap = {
  1: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
  2: "text-blue-400 bg-blue-500/10 border-blue-500/20",
  3: "text-amber-400 bg-amber-500/10 border-amber-500/20",
  4: "text-purple-400 bg-purple-500/10 border-purple-500/20",
};

export default function LocationInfo({ info }) {
  return (
    <div className="glass p-3 sm:p-5 h-full">
      <h3 className="text-sm font-semibold text-gray-300 mb-4">Live Location</h3>
      <div className="space-y-3">
        {info.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
            className={`flex items-start gap-3 p-3 rounded-lg border ${colorMap[item.type] || "text-gray-400 bg-white/5 border-white/10"}`}
          >
            <div className="text-lg mt-0.5 shrink-0">
              {iconMap[item.type] || <FaMapMarkerAlt />}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-medium text-gray-200">{item.message}</p>
              {item.hint && (
                <p className="text-[11px] text-gray-400 mt-0.5">{item.hint}</p>
              )}
              <p className="text-[10px] text-gray-500 mt-0.5">{item.label}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
