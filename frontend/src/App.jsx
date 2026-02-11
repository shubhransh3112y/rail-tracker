import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import Header from "./components/Header";
import TrainSearch from "./components/TrainSearch";
import TrainStatus from "./components/TrainStatus";
import Background from "./components/Background";

export default function App() {
  const [trainData, setTrainData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  return (
    <div className="relative min-h-screen overflow-hidden">
      <Background />
      <div className="relative z-10 max-w-5xl mx-auto px-3 sm:px-4 py-4 sm:py-8">
        <Header />
        <TrainSearch
          setTrainData={setTrainData}
          setLoading={setLoading}
          setError={setError}
          loading={loading}
        />
        <AnimatePresence mode="wait">
          {error && (
            <div className="mt-6 text-center text-red-400 glass p-4">
              {error}
            </div>
          )}
          {trainData && !error && (
            <TrainStatus data={trainData} />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
