import express from "express";
import Parser from "rss-parser";
import pLimit from "p-limit";
import dayjs from "dayjs";
import dotenv from "dotenv";
import { SOURCES } from "./sources.js";
import { classifyArticle } from "./classify.js";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 8787;

const parser = new Parser();
const limit = pLimit(5);

let cache = [];
let lastFetch = null;

async function fetchArticles() {
  const tasks = SOURCES.map(src =>
    limit(async () => {
      try {
        const feed = await parser.parseURL(src.url);
        return feed.items.map(item => ({
          title: item.title,
          description: item.contentSnippet || item.content || "",
          url: item.link,
          source: src.name,
          date: item.isoDate || item.pubDate,
          category: classifyArticle(item)
        }));
      } catch (err) {
        console.error(`Failed to fetch ${src.url}`, err);
        return [];
      }
    })
  );

  const results = await Promise.all(tasks);
  cache = results.flat().filter(a => a.category); // only keep tagged
  lastFetch = new Date();
}

app.get("/api/news", async (req, res) => {
  if (!lastFetch || (new Date() - lastFetch) > 10 * 60 * 1000) {
    await fetchArticles();
  }

  res.json({
    lastUpdated: lastFetch,
    articles: cache.sort((a, b) =>
      dayjs(b.date).valueOf() - dayjs(a.date).valueOf()
    ),
  });
});

app.listen(PORT, () =>
  console.log(`✅ Backend running at http://localhost:${PORT}`)
);
