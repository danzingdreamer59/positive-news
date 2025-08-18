import React, { useEffect, useState } from "react";

export default function App() {
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    async function load() {
      const res = await fetch("http://localhost:8787/api/news");
      const data = await res.json();
      setArticles(data.articles || []);
    }
    load();
  }, []);

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">🌱 Positive News</h1>
      <div className="grid gap-4">
        {articles.map((a, i) => (
          <a
            key={i}
            href={a.url}
            target="_blank"
            rel="noreferrer"
            className="p-4 bg-white shadow rounded-xl hover:bg-green-50 transition"
          >
            <h2 className="text-xl font-semibold">{a.title}</h2>
            <p className="text-gray-600">{a.description}</p>
            <p className="text-sm text-gray-500 mt-2">
              {a.source} • {new Date(a.date).toLocaleDateString()}
            </p>
          </a>
        ))}
      </div>
    </div>
  );
}
