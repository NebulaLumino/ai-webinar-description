"use client";

import { useState } from "react";

export default function WebinarDescriptionPage() {
  const [form, setForm] = useState({
    webinarTitle: "",
    topic: "",
    speakers: "",
    targetAudience: "",
    dateTime: "",
    keyTakeaways: "",
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState("");
  const [error, setError] = useState("");

  const generate = async () => {
    if (!form.webinarTitle || !form.topic) {
      setError("Please fill in webinar title and topic.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Generation failed");
      setResult(data.result);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 text-white">
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-pink-400 to-purple-500 bg-clip-text text-transparent mb-2">
            Webinar Description Generator
          </h1>
          <p className="text-gray-400">Generate compelling webinar descriptions and promotional content</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Form */}
          <div className="bg-gray-900/60 border border-gray-800 rounded-2xl p-6 space-y-5">
            <h2 className="text-xl font-semibold text-gray-200">Webinar Details</h2>

            <div>
              <label className="block text-sm text-gray-400 mb-1">Webinar Title *</label>
              <input
                type="text"
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-pink-500"
                placeholder="e.g., How AI is Transforming B2B Sales in 2026"
                value={form.webinarTitle}
                onChange={(e) => setForm({ ...form, webinarTitle: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-1">Topic *</label>
              <textarea
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-pink-500 resize-none"
                rows={3}
                placeholder="e.g., Practical strategies for using AI to automate outreach, personalize messaging, and close more deals faster..."
                value={form.topic}
                onChange={(e) => setForm({ ...form, topic: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-1">Speakers (Name / Title / Company each on new line)</label>
              <textarea
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-pink-500 resize-none"
                rows={3}
                placeholder="e.g., Jane Smith / Head of Revenue / TechCorp&#10;John Doe / AI Researcher / Stanford"
                value={form.speakers}
                onChange={(e) => setForm({ ...form, speakers: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-1">Target Audience</label>
              <textarea
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-pink-500 resize-none"
                rows={2}
                placeholder="e.g., Sales leaders, revenue ops managers, and B2B founders at growth-stage companies..."
                value={form.targetAudience}
                onChange={(e) => setForm({ ...form, targetAudience: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-1">Date/Time</label>
              <input
                type="text"
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-pink-500"
                placeholder="e.g., Thursday, April 15, 2026 at 11:00 AM PT"
                value={form.dateTime}
                onChange={(e) => setForm({ ...form, dateTime: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-sm text-gray-400 mb-1">Key Takeaways (comma-separated, 3-5)</label>
              <input
                type="text"
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-pink-500"
                placeholder="e.g., 5 AI prompts for personalized outreach, reduce CAC by 30%, real case studies"
                value={form.keyTakeaways}
                onChange={(e) => setForm({ ...form, keyTakeaways: e.target.value })}
              />
            </div>

            {error && <p className="text-red-400 text-sm">{error}</p>}

            <button
              onClick={generate}
              disabled={loading}
              className="w-full bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500 disabled:opacity-50 text-white font-semibold py-3 rounded-xl transition-all"
            >
              {loading ? "Generating..." : "Generate Description"}
            </button>
          </div>

          {/* Output */}
          <div className="bg-gray-900/60 border border-gray-800 rounded-2xl p-6">
            <h2 className="text-xl font-semibold text-gray-200 mb-4">Generated Content</h2>
            {result ? (
              <div className="prose prose-invert prose-sm max-w-none text-gray-300 whitespace-pre-wrap overflow-auto max-h-[600px]">
                {result}
              </div>
            ) : (
              <div className="flex items-center justify-center h-64 text-gray-600">
                <p>Your generated description will appear here</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
