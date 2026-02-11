import { useState } from "react";
import { motion } from "framer-motion";
import { FaSearch } from "react-icons/fa";
import { HiOutlineSparkles } from "react-icons/hi2";
import axios from "axios";
import LoadingSpinner from "./LoadingSpinner";

export default function TrainSearch({ setTrainData, setLoading, setError, loading }) {
  const [trainNo, setTrainNo] = useState("");

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!trainNo.trim()) return;

    setLoading(true);
    setError("");
    setTrainData(null);

    try {
      const { data } = await axios.get(`/api/trains/status?trainNo=${trainNo.trim()}`);
      if (!data?.status || !data?.data) {
        throw new Error("Could not fetch train data. Check your API key or train number.");
      }
      setTrainData(data.data);
    } catch (err) {
      const msg = err.response?.data?.error || err.message || "Something went wrong.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  const popularTrains = [
    { no: "12301", name: "Rajdhani Exp" },
    { no: "12951", name: "Mumbai Rajdhani" },
    { no: "12259", name: "Duronto Exp" },
    { no: "12621", name: "Tamil Nadu Exp" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
    >
      <form onSubmit={handleSearch} className="glass glow p-5 sm:p-6 md:p-8">
        {/* Search input */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={trainNo}
              onChange={(e) => setTrainNo(e.target.value)}
              placeholder="Enter train number (e.g., 12301)"
              className="w-full pl-11 pr-4 py-3.5 bg-white/5 border border-white/10 rounded-xl
                         text-white placeholder:text-gray-500 outline-none
                         focus:border-blue-500/50 input-glow transition-all duration-300"
            />
          </div>
          <motion.button
            type="submit"
            disabled={loading || !trainNo.trim()}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="px-6 sm:px-8 py-3 sm:py-3.5 bg-gradient-to-r from-blue-600 to-blue-500 rounded-xl
                       font-semibold flex items-center justify-center gap-2 text-sm sm:text-base
                       hover:from-blue-500 hover:to-blue-400 transition-all duration-300
                       disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-blue-500/20"
          >
            {loading ? (
              <LoadingSpinner size="sm" />
            ) : (
              <>
                <HiOutlineSparkles className="text-lg" />
                Track Train
              </>
            )}
          </motion.button>
        </div>

        {/* Popular trains */}
        <div className="mt-4 flex flex-wrap gap-2">
          <span className="text-xs text-gray-500 self-center mr-1">Popular:</span>
          {popularTrains.map((t) => (
            <motion.button
              key={t.no}
              type="button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setTrainNo(t.no)}
              className="text-xs px-3 py-1.5 rounded-lg bg-white/5 border border-white/10
                         hover:bg-white/10 hover:border-blue-500/30 transition-all text-gray-300"
            >
              {t.no} — {t.name}
            </motion.button>
          ))}
        </div>
      </form>
    </motion.div>
  );
}
