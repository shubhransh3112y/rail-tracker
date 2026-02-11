import { motion } from "framer-motion";

export default function LoadingSpinner({ size = "md" }) {
  const dim = size === "sm" ? "w-5 h-5" : "w-10 h-10";

  return (
    <div className="flex items-center justify-center">
      <motion.div
        className={`${dim} border-2 border-white/20 border-t-blue-400 rounded-full`}
        animate={{ rotate: 360 }}
        transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
      />
    </div>
  );
}
