import axios from "axios";

export default async function handler(req, res) {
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
    res.status(200).json(data);
  } catch (err) {
    console.error("Search error:", err.message);
    res.status(502).json({ error: "Failed to search trains" });
  }
}
