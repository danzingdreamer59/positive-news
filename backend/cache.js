// Simple in-memory cache
let cachedNews = [];
let lastUpdated = null;

function setCache(news) {
  cachedNews = news;
  lastUpdated = new Date();
}

function getCache() {
  return { news: cachedNews, lastUpdated };
}

module.exports = { setCache, getCache };

