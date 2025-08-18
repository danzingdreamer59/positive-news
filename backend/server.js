const express = require("express");
const cors = require("cors");
const { fetchNews } = require("./utils/fetchNews"); // Your existing function
const { setCache, getCache } = require("./cache");

const app = express();
app.use(cors());

const PORT = process.env.PORT || 5000;

// Serve cached news
app.get("/api/news", (req, res) => {
  const { news, lastUpdated } = getCache();
  res.json({ news, lastUpdated });
});

// Endpoint for cron job to refresh cache
app.get("/api/refresh", async (req, res) => {
  try {
    const news = await fetchNews();
    setCache(news);
    res.json({ success: true, updated: new Date(), count: news.length });
  } catch (err) {
    res.status(500).json({ error: "Failed to refresh news" });
  }
});

app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});
