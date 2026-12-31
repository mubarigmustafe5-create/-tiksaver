"use client";

import { useState } from "react";

export default function Home() {
  const [url, setUrl] = useState("");

  return (
    <main className="min-h-screen bg-[#080b14] text-white">
      <nav className="flex justify-between items-center px-6 md:px-16 py-6 border-b border-white/10">
        <h1 className="text-2xl font-bold">
          Tik<span className="text-emerald-400">Saver</span>
        </h1>

        <span className="text-sm text-gray-400">
          Fast • Free • Easy
        </span>
      </nav>

      <section className="max-w-4xl mx-auto text-center px-6 pt-24">
        <div className="inline-block px-4 py-2 rounded-full bg-emerald-400/10 text-emerald-400 text-sm mb-6">
          ✨ Free TikTok Video Downloader
        </div>

        <h2 className="text-4xl md:text-6xl font-extrabold leading-tight">
          Download TikTok Videos
          <span className="block text-emerald-400">
            Without Watermark
          </span>
        </h2>

        <p className="text-gray-400 mt-6 text-lg">
          Save your favorite TikTok videos quickly and easily.
          No registration required.
        </p>

        <div className="mt-12 bg-white/5 border border-white/10 rounded-2xl p-3 flex flex-col md:flex-row gap-3">
          <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="Paste TikTok video link here..."
            className="flex-1 bg-transparent px-5 py-4 outline-none text-white placeholder-gray-500"
          />

          <button
            onClick={() => {
              if (!url.trim()) {
                alert("Please paste a TikTok video link.");
                return;
              }

              alert("Downloader API will be connected soon.");
            }}
            className="bg-emerald-400 hover:bg-emerald-300 text-black font-bold px-8 py-4 rounded-xl transition"
          >
            Download →
          </button>
        </div>

        <p className="text-gray-500 text-sm mt-5">
          Paste link • Click download • Save video
        </p>
      </section>

      <section className="max-w-5xl mx-auto px-6 py-24 grid md:grid-cols-3 gap-6">
        {[
          {
            icon: "⚡",
            title: "Fast Download",
            description: "Download videos quickly and easily.",
          },
          {
            icon: "🎬",
            title: "HD Quality",
            description: "Enjoy high-quality video downloads.",
          },
          {
            icon: "🔒",
            title: "Safe & Simple",
            description: "No account registration required.",
          },
        ].map((feature) => (
          <div
            key={feature.title}
            className="bg-white/5 border border-white/10 rounded-2xl p-8 text-center"
          >
            <div className="text-4xl mb-5">{feature.icon}</div>
            <h3 className="text-xl font-bold mb-3">
              {feature.title}
            </h3>
            <p className="text-gray-400">
              {feature.description}
            </p>
          </div>
        ))}
      </section>

      <footer className="border-t border-white/10 text-center py-8 text-gray-500 text-sm">
        © 2026 TikSaver. All rights reserved.
      </footer>
    </main>
  );
}