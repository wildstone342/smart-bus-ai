"use client";

import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  return (
    <main className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white flex flex-col items-center justify-center p-6">

      {/* TITLE */}
      <h1 className="text-5xl font-bold text-center mb-4">
        🚍 Smart Bus Transport System
      </h1>

      <p className="text-gray-400 text-center max-w-xl mb-10">
        AI-based bus monitoring, passenger tracking, and predictive dispatch system
        for Mangalore smart transport network.
      </p>

      {/* BUTTON */}
      <button
        onClick={() => router.push("/dashboard")}
        className="px-8 py-4 bg-blue-600 hover:bg-blue-700 transition rounded-2xl text-lg font-semibold shadow-lg"
      >
        🚀 Explore Dashboard
      </button>

      {/* EXTRA INFO BOX */}
      <div className="mt-12 grid md:grid-cols-3 gap-6 max-w-4xl w-full">

        <div className="bg-gray-900 p-5 rounded-2xl border border-gray-800">
          <h2 className="text-xl font-bold">📊 Live Tracking</h2>
          <p className="text-gray-400 text-sm mt-2">
            Monitor buses and passenger flow in real-time.
          </p>
        </div>

        <div className="bg-gray-900 p-5 rounded-2xl border border-gray-800">
          <h2 className="text-xl font-bold">🧠 AI Prediction</h2>
          <p className="text-gray-400 text-sm mt-2">
            Predict crowd levels and optimize bus dispatch.
          </p>
        </div>

        <div className="bg-gray-900 p-5 rounded-2xl border border-gray-800">
          <h2 className="text-xl font-bold">🚍 Smart Routing</h2>
          <p className="text-gray-400 text-sm mt-2">
            Improve efficiency of government bus routes.
          </p>
        </div>

      </div>

    </main>
  );
}