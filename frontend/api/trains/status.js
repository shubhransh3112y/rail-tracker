import axios from "axios";

export default async function handler(req, res) {
  const { trainNo, startDay } = req.query;
  if (!trainNo) return res.status(400).json({ error: "trainNo is required" });

  try {
    const { data } = await axios.get(
      "https://irctc1.p.rapidapi.com/api/v1/liveTrainStatus",
      {
        params: { trainNo, startDay: startDay || "1" },
        headers: {
          "x-rapidapi-key": process.env.RAPIDAPI_KEY,
          "x-rapidapi-host": "irctc1.p.rapidapi.com",
        },
      }
    );
    res.status(200).json(data);
  } catch (err) {
    console.error("Live status error:", err.message);
    res.status(502).json({ error: "Failed to fetch live status" });
  }
}
