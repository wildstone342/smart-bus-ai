"use client";

import { useEffect, useState } from "react";

import LiveMap from "@/components/LiveMap";
import CameraAI from "@/components/CameraAI";
import AnalyticsGraph from "@/components/AnalyticsGraph";
import ForecastGraph from "@/components/ForecastGraph";

import { predictBus } from "@/lib/predict";
import { generatePrediction } from "@/lib/analytics";

export default function Dashboard() {

  const [mounted, setMounted] = useState(false);

  const [activeTab, setActiveTab] = useState("live");

  const [buses, setBuses] = useState([]);

  const [cameraCount, setCameraCount] = useState(0);

  const [time, setTime] = useState("");

  // ⏰ live clock
  useEffect(() => {

    const interval = setInterval(() => {

      const now = new Date();

      setTime(
        now.toLocaleTimeString()
      );

    }, 1000);

    return () => clearInterval(interval);

  }, []);

  // hydration fix
  useEffect(() => {
    setMounted(true);
  }, []);

  // fetch buses
  async function fetchBuses() {

    try {

      const res = await fetch("/api/buses");

      const data = await res.json();

      setBuses(data);

    } catch (err) {

      console.log(err);

    }
  }

  // auto refresh
  useEffect(() => {

    if (!mounted) return;

    fetchBuses();

    const interval = setInterval(() => {

      fetchBuses();

    }, 5000);

    return () => clearInterval(interval);

  }, [mounted]);

  if (!mounted) return null;

  // stats
  const totalPassengers = buses.reduce(
    (sum, bus) => sum + bus.passengers,
    0
  );

  const criticalBuses = buses.filter((bus) => {

    const prediction = predictBus(bus);

    return prediction.level === "CRITICAL";

  });

  return (

    <div className="min-h-screen bg-black text-white overflow-hidden relative">

      {/* animated background */}
      <div className="absolute inset-0 overflow-hidden">

        <div className="absolute w-[500px] sm:w-[700px] h-[500px] sm:h-[700px] bg-cyan-500/10 rounded-full blur-3xl top-[-200px] left-[-200px] animate-pulse" />

        <div className="absolute w-[400px] sm:w-[600px] h-[400px] sm:h-[600px] bg-purple-500/10 rounded-full blur-3xl bottom-[-200px] right-[-200px] animate-pulse" />

      </div>

      <div className="relative z-10 p-3 sm:p-6">

        {/* HEADER */}
        <div className="mb-5 sm:mb-8">

          <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4">

            <div>

              <h1 className="text-3xl sm:text-5xl font-black tracking-tight bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent leading-tight">

                Mangalore Smart Mobility Network

              </h1>

              <p className="text-gray-400 mt-2 text-sm sm:text-lg">

                AI-Powered Government Transport Intelligence Platform

              </p>

            </div>

            <div className="bg-white/5 backdrop-blur-xl border border-white/10 px-4 sm:px-5 py-3 sm:py-4 rounded-3xl shadow-2xl w-full sm:w-fit">

              <p className="text-gray-400 text-xs sm:text-sm">
                SYSTEM TIME
              </p>

              <h2 className="text-xl sm:text-2xl font-bold text-cyan-400">
                {time}
              </h2>

            </div>

          </div>

        </div>

        {/* LIVE TICKER */}
        <div className="mb-5 sm:mb-6 overflow-hidden rounded-2xl border border-cyan-500/20 bg-cyan-500/10 backdrop-blur-xl">

          <div className="animate-[marquee_20s_linear_infinite] whitespace-nowrap py-3 px-4 text-cyan-300 text-sm sm:text-base">

            🚍 LIVE: Surathkal congestion rising •
            ETA delays expected near Lalbagh •
            Passenger density increasing during evening peak hours •
            Smart analytics system active •

          </div>

        </div>

        {/* ALERT */}
        {criticalBuses.length > 0 && (

          <div className="bg-red-500/20 border border-red-500/30 backdrop-blur-xl rounded-3xl p-4 sm:p-5 mb-5 sm:mb-6 shadow-2xl shadow-red-500/20 animate-pulse text-sm sm:text-base">

            🚨 {criticalBuses.length} Critical Routes Detected

          </div>
        )}

        {/* TOP STATS */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 mb-6 sm:mb-8">

          <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl p-4 sm:p-6 shadow-2xl">

            <p className="text-gray-400 text-xs sm:text-sm">
              🚍 Active Buses
            </p>

            <h2 className="text-2xl sm:text-4xl font-black mt-2 sm:mt-3 text-cyan-400">
              {buses.length}
            </h2>

          </div>

          <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl p-4 sm:p-6 shadow-2xl">

            <p className="text-gray-400 text-xs sm:text-sm">
              👥 Total Passengers
            </p>

            <h2 className="text-2xl sm:text-4xl font-black mt-2 sm:mt-3 text-green-400">
              {totalPassengers}
            </h2>

          </div>

          <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl p-4 sm:p-6 shadow-2xl">

            <p className="text-gray-400 text-xs sm:text-sm">
              📸 Camera Detections
            </p>

            <h2 className="text-2xl sm:text-4xl font-black mt-2 sm:mt-3 text-yellow-300">
              {cameraCount}
            </h2>

          </div>

          <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl p-4 sm:p-6 shadow-2xl">

            <p className="text-gray-400 text-xs sm:text-sm">
              🚨 Critical Routes
            </p>

            <h2 className="text-2xl sm:text-4xl font-black mt-2 sm:mt-3 text-red-400">
              {criticalBuses.length}
            </h2>

          </div>

        </div>

        {/* NAVIGATION */}
        <div className="flex gap-3 overflow-x-auto pb-2 mb-6 sm:mb-8 scrollbar-hide">

          {[
            {
              id: "live",
              label: "📍 Live",
              color: "bg-green-500",
            },
            {
              id: "ai",
              label: "🧠 AI",
              color: "bg-blue-500",
            },
            {
              id: "analytics",
              label: "📈 Analytics",
              color: "bg-cyan-500",
            },
            {
              id: "forecast",
              label: "📊 Forecast",
              color: "bg-orange-500",
            },
          ].map((tab) => (

            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 sm:px-6 py-3 rounded-2xl font-semibold whitespace-nowrap transition-all duration-300 backdrop-blur-xl border border-white/10 text-sm sm:text-base ${
                activeTab === tab.id
                  ? `${tab.color} shadow-2xl scale-105`
                  : "bg-white/5 hover:bg-white/10"
              }`}
            >
              {tab.label}
            </button>

          ))}

        </div>

        {/* LIVE TAB */}
        {activeTab === "live" && (

          <div className="space-y-5 sm:space-y-6 animate-fadeIn">

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-5 sm:gap-6">

              <LiveMap />

              <CameraAI
                onDetect={() =>
                  setCameraCount((prev) => prev + 1)
                }
              />

            </div>

            <AnalyticsGraph />

          </div>
        )}

        {/* AI TAB */}
        {activeTab === "ai" && (

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6">

            {buses.map((bus) => {

              const prediction = predictBus(bus);

              return (

                <div
                  key={bus._id}
                  className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl p-5 sm:p-6 shadow-2xl"
                >

                  <h2 className="text-xl sm:text-2xl font-bold mb-5">
                    {bus.route}
                  </h2>

                  <div className="space-y-4">

                    <div>

                      <div className="flex justify-between mb-2 text-sm sm:text-base">

                        <span>Occupancy</span>

                        <span>
                          {bus.passengers}/{bus.capacity}
                        </span>

                      </div>

                      <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden">

                        <div
                          className={`h-full ${
                            prediction.level === "CRITICAL"
                              ? "bg-red-500"
                              : prediction.level === "HIGH"
                              ? "bg-yellow-400"
                              : "bg-green-500"
                          }`}
                          style={{
                            width: `${
                              (bus.passengers /
                                bus.capacity) *
                              100
                            }%`,
                          }}
                        />

                      </div>

                    </div>

                    <p className="text-cyan-300 text-sm sm:text-base">
                      🧠 AI Score:
                      {" "}
                      {prediction.score}
                    </p>

                    <p
                      className={`font-bold text-lg ${
                        prediction.level === "CRITICAL"
                          ? "text-red-400"
                          : prediction.level === "HIGH"
                          ? "text-yellow-300"
                          : "text-green-400"
                      }`}
                    >
                      {prediction.level}
                    </p>

                    <p className="text-gray-300 text-sm sm:text-base">
                      {prediction.action}
                    </p>

                  </div>

                </div>
              );
            })}

          </div>
        )}

        {/* ANALYTICS TAB */}
        {activeTab === "analytics" && (

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6">

            {buses.map((bus) => {

              const analytics =
                generatePrediction(bus);

              return (

                <div
                  key={bus._id}
                  className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl p-5 sm:p-6 shadow-2xl"
                >

                  <h2 className="text-xl sm:text-2xl font-bold mb-5">
                    {bus.route}
                  </h2>

                  <div className="space-y-4 text-sm sm:text-base">

                    <div className="flex justify-between">
                      <span>Expected Crowd</span>

                      <span
                        className={
                          analytics.crowd === "High"
                            ? "text-red-400"
                            : analytics.crowd === "Medium"
                            ? "text-yellow-300"
                            : "text-green-400"
                        }
                      >
                        {analytics.crowd}
                      </span>
                    </div>

                    <div className="flex justify-between">
                      <span>Occupancy Forecast</span>

                      <span className="text-cyan-400">
                        {analytics.occupancy}%
                      </span>
                    </div>

                    <div className="flex justify-between">
                      <span>Estimated Delay</span>

                      <span className="text-orange-400">
                        {analytics.delay} mins
                      </span>
                    </div>

                    <div className="flex justify-between">
                      <span>Congestion Level</span>

                      <span className="text-pink-400">
                        {analytics.congestion}
                      </span>
                    </div>

                  </div>

                </div>
              );
            })}

          </div>
        )}

        {/* FORECAST TAB */}
        {activeTab === "forecast" && (

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-5 sm:gap-6">

            {buses.map((bus) => (

              <ForecastGraph
                key={bus._id}
                route={bus.route}
              />

            ))}

          </div>
        )}

      </div>

    </div>
  );
}