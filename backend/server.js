require("dotenv").config();
const express = require("express");
const cors = require("cors");
const axios = require("axios");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// ─── Health check ────────────────────────────────────────────────
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});

// ─── Search train by number / name ──────────────────────────────
app.get("/api/trains/search", async (req, res) => {
  const { query } = req.query;
  if (!query) return res.status(400).json({ error: "query parameter required" });

  try {
    const { data } = await axios.get(
      "https://irctc1.p.rapidapi.com/api/v1/searchTrain",
      {
        params: { query },
        headers: {
          "x-rapidapi-key": process.env.RAPIDAPI_KEY,
          "x-rapidapi-host": "irctc1.p.rapidapi.com",
        },
      }
    );
    res.json(data);
  } catch (err) {
    console.error("Train search error:", err.message);
    res.status(502).json({ error: "Failed to fetch train info" });
  }
});

// ─── Get live train status ──────────────────────────────────────
app.get("/api/trains/status", async (req, res) => {
  const { trainNo, startDay } = req.query;
  if (!trainNo) return res.status(400).json({ error: "trainNo is required" });

  try {
    const { data } = await axios.get(
      "https://irctc1.p.rapidapi.com/api/v1/liveTrainStatus",
      {
        params: {
          trainNo,
          startDay: startDay || "1",
        },
        headers: {
          "x-rapidapi-key": process.env.RAPIDAPI_KEY,
          "x-rapidapi-host": "irctc1.p.rapidapi.com",
        },
      }
    );
    res.json(data);
  } catch (err) {
    console.error("Live status error:", err.message);
    res.status(502).json({ error: "Failed to fetch live status" });
  }
});

// ─── Get train schedule / route ─────────────────────────────────
app.get("/api/trains/schedule", async (req, res) => {
  const { trainNo } = req.query;
  if (!trainNo) return res.status(400).json({ error: "trainNo is required" });

  try {
    const { data } = await axios.get(
      "https://irctc1.p.rapidapi.com/api/v1/getTrainSchedule",
      {
        params: { trainNo },
        headers: {
          "x-rapidapi-key": process.env.RAPIDAPI_KEY,
          "x-rapidapi-host": "irctc1.p.rapidapi.com",
        },
      }
    );
    res.json(data);
  } catch (err) {
    console.error("Schedule error:", err.message);
    res.status(502).json({ error: "Failed to fetch schedule" });
  }
});

// ─── Demo / mock endpoint (works without API key) ───────────────
app.get("/api/trains/demo", (req, res) => {
  const { trainNo } = req.query;
  const now = new Date();
  res.json({
    status: true,
    message: "Demo data — replace RAPIDAPI_KEY in .env for live data",
    data: {
      success: true,
      train_number: trainNo || "22911",
      train_name: "Shipra Express",
      source: "INDB",
      destination: "HWH",
      source_stn_name: "INDORE JN BG",
      dest_stn_name: "HOWRAH JN",
      run_days: "TUE,THU,SAT",
      journey_time: 1885,
      train_start_date: "2026-02-10",
      std: "2026-02-10 23:30",
      pantry_available: false,
      is_run_day: true,
      data_from: "mntes",
      delay: 18,
      distance_from_source: 1245,
      total_distance: 1734,
      avg_speed: 53,
      current_station_code: "RFJ",
      current_station_name: "RAFIGANJ~",
      status: "T",
      eta: "22:53",
      etd: "22:53",
      ahead_distance: 6,
      ahead_distance_text: "6 kms ahead",
      status_as_of: "As of few seconds ago",
      platform_number: 0,
      update_time: now.toISOString(),
      bubble_message: {
        station_name: "ISMAILPUR",
        message_type: "3 kms to",
        station_time: "(1245 kms Covered so far)",
      },
      next_stoppage_info: {
        next_stoppage_title: "Next:",
        next_stoppage: "GAYA JN",
        next_stoppage_time_diff: "in 25 mins",
        next_stoppage_delay: 13,
      },
      current_location_info: [
        { type: 1, label: "As of few seconds ago", message: "Crossed RAFIGANJ~ at 22:53", readable_message: "Crossed rafiganj at 22:53", hint: "Delay 18m" },
        { type: 2, label: "As of few seconds ago", message: "32 kms to GAYA JN", readable_message: "32 kilometer to gaya junction", hint: "1245 kms Covered so far" },
        { type: 3, label: "As of few seconds ago", message: "3 kms to ISMAILPUR", readable_message: "3 kilometer to ismailpur", hint: "No-halt station" },
        { type: 4, label: "As of few seconds ago", message: "6 kms ahead of RAFIGANJ~", readable_message: "6 kilometers ahead of rafiganj", hint: "Travelling East" },
      ],
      previous_stations: [
        { si_no: 1, station_code: "INDB", station_name: "INDORE JN BG", distance_from_source: 0, sta: "23:30", std: "23:30", eta: "23:36", etd: "23:36", halt: 0, a_day: 0, arrival_delay: 6, platform_number: 4, stoppage_number: 1, non_stops: [] },
        { si_no: 7, station_code: "DWX", station_name: "DEWAS", distance_from_source: 39, sta: "23:56", std: "23:58", eta: "23:56", etd: "23:58", halt: 2, a_day: 0, arrival_delay: 0, platform_number: 2, stoppage_number: 2, non_stops: [] },
        { si_no: 13, station_code: "UJN", station_name: "UJJAIN JN", distance_from_source: 80, sta: "00:55", std: "01:10", eta: "00:45", etd: "01:15", halt: 30, a_day: 1, arrival_delay: 0, platform_number: 1, stoppage_number: 3, non_stops: [] },
        { si_no: 38, station_code: "SHRN", station_name: "SANT HIRDARAM NAGAR", distance_from_source: 253, sta: "03:30", std: "03:35", eta: "03:30", etd: "03:35", halt: 5, a_day: 1, arrival_delay: 0, platform_number: 2, stoppage_number: 5, non_stops: [] },
        { si_no: 58, station_code: "BINA", station_name: "BINA JN", distance_from_source: 400, sta: "06:25", std: "06:35", eta: "06:19", etd: "06:46", halt: 27, a_day: 1, arrival_delay: 0, platform_number: 4, stoppage_number: 8, non_stops: [] },
        { si_no: 67, station_code: "SGO", station_name: "SAUGOR", distance_from_source: 475, sta: "07:35", std: "07:40", eta: "07:55", etd: "08:00", halt: 5, a_day: 1, arrival_delay: 20, platform_number: 1, stoppage_number: 10, non_stops: [] },
        { si_no: 89, station_code: "KMZ", station_name: "KATNI MURWARA", distance_from_source: 661, sta: "10:15", std: "10:25", eta: "11:18", etd: "11:28", halt: 10, a_day: 1, arrival_delay: 63, platform_number: 1, stoppage_number: 13, non_stops: [] },
        { si_no: 100, station_code: "STA", station_name: "SATNA", distance_from_source: 761, sta: "12:35", std: "12:40", eta: "12:53", etd: "12:58", halt: 5, a_day: 1, arrival_delay: 18, platform_number: 2, stoppage_number: 15, non_stops: [] },
        { si_no: 125, station_code: "PCOI", station_name: "PRAYAGRAJ CHHEOKI JN", distance_from_source: 930, sta: "16:35", std: "16:40", eta: "17:18", etd: "17:33", halt: 15, a_day: 1, arrival_delay: 43, platform_number: 2, stoppage_number: 19, non_stops: [] },
        { si_no: 145, station_code: "DDU", station_name: "PT DEEN DAYAL UPADHYAYA JN", distance_from_source: 1074, sta: "20:13", std: "20:20", eta: "20:06", etd: "20:20", halt: 14, a_day: 1, arrival_delay: 0, platform_number: 3, stoppage_number: 23, non_stops: [] },
        { si_no: 164, station_code: "SSM", station_name: "SASARAM", distance_from_source: 1174, sta: "21:30", std: "21:32", eta: "21:49", etd: "21:51", halt: 2, a_day: 1, arrival_delay: 19, platform_number: 3, stoppage_number: 25, non_stops: [] },
        { si_no: 172, station_code: "AUBR", station_name: "ANUGRAHA NARAYAN ROAD", distance_from_source: 1208, sta: "22:04", std: "22:06", eta: "22:30", etd: "22:32", halt: 2, a_day: 1, arrival_delay: 26, platform_number: 3, stoppage_number: 27, non_stops: [] },
      ],
      upcoming_stations: [
        { si_no: 184, station_code: "GAYA", station_name: "GAYA JN", distance_from_source: 1277, distance_from_current_station: 32, distance_from_current_station_txt: "Next stop 32 kms to go", sta: "23:10", std: "23:15", eta: "23:23", etd: "23:28", halt: 5, a_day: 1, arrival_delay: 13, departure_delay: 13, platform_number: 6, on_time_rating: 6, stoppage_number: 28, food_available: false, non_stops: [] },
        { si_no: 198, station_code: "KQR", station_name: "KODERMA", distance_from_source: 1353, distance_from_current_station: 108, distance_from_current_station_txt: "Next stop 108 kms to go", sta: "00:33", std: "00:35", eta: "00:33", etd: "00:35", halt: 2, a_day: 2, arrival_delay: 0, departure_delay: 0, platform_number: 3, on_time_rating: 7, stoppage_number: 29, food_available: false, non_stops: [] },
        { si_no: 222, station_code: "DHN", station_name: "DHANBAD JN", distance_from_source: 1476, distance_from_current_station: 231, distance_from_current_station_txt: "Next stop 231 kms to go", sta: "02:25", std: "02:30", eta: "02:25", etd: "02:30", halt: 5, a_day: 2, arrival_delay: 0, departure_delay: 0, platform_number: 1, on_time_rating: 7, stoppage_number: 33, food_available: false, non_stops: [] },
        { si_no: 234, station_code: "ASN", station_name: "ASANSOL JN", distance_from_source: 1535, distance_from_current_station: 290, distance_from_current_station_txt: "Next stop 290 kms to go", sta: "03:38", std: "03:43", eta: "03:38", etd: "03:43", halt: 5, a_day: 2, arrival_delay: 0, departure_delay: 0, platform_number: 5, on_time_rating: 9, stoppage_number: 34, food_available: false, non_stops: [] },
        { si_no: 258, station_code: "BWN", station_name: "BARDDHAMAN JN", distance_from_source: 1640, distance_from_current_station: 395, distance_from_current_station_txt: "Next stop 395 kms to go", sta: "05:12", std: "05:14", eta: "05:12", etd: "05:14", halt: 2, a_day: 2, arrival_delay: 0, departure_delay: 0, platform_number: 3, on_time_rating: 8, stoppage_number: 36, food_available: false, non_stops: [] },
        { si_no: 295, station_code: "HWH", station_name: "HOWRAH JN", distance_from_source: 1734, distance_from_current_station: 489, distance_from_current_station_txt: "Next stop 489 kms to go", sta: "06:55", std: "06:55", eta: "06:55", etd: "06:55", halt: 0, a_day: 2, arrival_delay: 0, departure_delay: 0, platform_number: 14, on_time_rating: 7, stoppage_number: 37, food_available: false, non_stops: [] },
      ],
      disclaimer: "Train running status is compiled from crowd-sourced data and may vary.",
    },
  });
});

app.listen(PORT, () => {
  console.log(`🚂 Train Status API running on http://localhost:${PORT}`);
});
