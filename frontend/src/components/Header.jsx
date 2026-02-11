import { motion } from "framer-motion";
import { FaTrain } from "react-icons/fa";

export default function Header() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className="text-center mb-6 sm:mb-10"
    >
      <div className="flex items-center justify-center gap-3 mb-3">
        <motion.div
          animate={{ x: [0, 12, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <FaTrain className="text-3xl sm:text-4xl text-blue-400" />
        </motion.div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent">
          Rail Tracker
        </h1>
      </div>
      <p className="text-gray-400 text-sm sm:text-lg">
        Indian Railway Live Train Status
      </p>
      <motion.div
        className="mt-4 h-[2px] w-32 mx-auto bg-gradient-to-r from-transparent via-blue-500 to-transparent"
        animate={{ scaleX: [0.5, 1, 0.5] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />
    </motion.header>
  );
}
