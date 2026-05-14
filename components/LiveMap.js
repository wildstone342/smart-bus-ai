"use client";

import { useEffect, useState } from "react";

export default function LiveMap() {

  const [buses, setBuses] = useState([
    {
      id: 1,
      route: "State Bank → Surathkal",
      top: 20,
      left: 10,
      color: "bg-green-500",
      speed: 1.2,
      passengers: 42,
      nextStop: "Lalbagh",
    },
    {
      id: 2,
      route: "Mangalore → Udupi",
      top: 45,
      left: 5,
      color: "bg-yellow-400",
      speed: 1.8,
      passengers: 67,
      nextStop: "Kuloor",
    },
    {
      id: 3,
      route: "Pumpwell → Moodbidri",
      top: 70,
      left: 15,
      color: "bg-red-500",
      speed: 2.5,
      passengers: 84,
      nextStop: "Kankanady",
    },
    {
      id: 4,
      route: "Lalbagh → Kuloor",
      top: 85,
      left: 20,
      color: "bg-cyan-400",
      speed: 1.5,
      passengers: 31,
      nextStop: "State Bank",
    },
  ]);

  // 🚍 animate buses
  useEffect(() => {

    const interval = setInterval(() => {

      setBuses((prev) =>
        prev.map((bus) => {

          let newLeft = bus.left + bus.speed;

          // restart route
          if (newLeft > 95) {
            newLeft = 5;
          }

          // dynamic passenger simulation
          let passengers =
            bus.passengers +
            Math.floor(Math.random() * 7 - 3);

          if (passengers < 10) passengers = 10;
          if (passengers > 100) passengers = 100;

          return {
            ...bus,
            left: newLeft,
            passengers,
          };
        })
      );

    }, 120);

    return () => clearInterval(interval);

  }, []);

  // 🚦 congestion logic
  function getCongestion(passengers) {

    if (passengers >= 75) {
      return {
        label: "High",
        color: "text-red-400",
      };
    }

    if (passengers >= 45) {
      return {
        label: "Moderate",
        color: "text-yellow-300",
      };
    }

    return {
      label: "Low",
      color: "text-green-400",
    };
  }

  // ⏱ ETA logic
  function calculateETA(left) {

    const remaining = 100 - left;

    return Math.max(
      1,
      Math.floor(remaining / 10)
    );
  }

  return (

    <div className="bg-white/5 border border-white/10 rounded-2xl p-5">

      {/* HEADER */}
      <div className="flex justify-between items-center mb-5">

        <div>

          <h2 className="text-2xl font-bold">
            🗺️ Smart Live Bus Tracking
          </h2>

          <p className="text-gray-400 mt-1">
            Real-time Mangalore transport intelligence
          </p>

        </div>

        <div className="bg-green-500/20 text-green-400 px-4 py-2 rounded-xl animate-pulse">

          ● LIVE NETWORK

        </div>

      </div>

      {/* MAP */}
      <div className="relative h-[520px] bg-gradient-to-br from-slate-900 to-black rounded-2xl overflow-hidden border border-white/10">

        {/* GRID */}
        <div className="absolute inset-0 opacity-20">

          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-full border-t border-cyan-500/20"
              style={{ top: `${i * 5}%` }}
            />
          ))}

          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute h-full border-l border-cyan-500/20"
              style={{ left: `${i * 5}%` }}
            />
          ))}

        </div>

        {/* ROUTES */}
        <div className="absolute top-[20%] left-[5%] w-[90%] h-1 bg-green-500/40 rounded-full" />

        <div className="absolute top-[45%] left-[5%] w-[85%] h-1 bg-yellow-400/40 rounded-full" />

        <div className="absolute top-[70%] left-[5%] w-[80%] h-1 bg-red-500/40 rounded-full" />

        <div className="absolute top-[85%] left-[5%] w-[88%] h-1 bg-cyan-400/40 rounded-full" />

        {/* STOPS */}
        <div className="absolute top-[18%] left-[10%] text-xs text-gray-300">
          State Bank
        </div>

        <div className="absolute top-[18%] left-[80%] text-xs text-gray-300">
          Surathkal
        </div>

        <div className="absolute top-[43%] left-[10%] text-xs text-gray-300">
          Mangalore
        </div>

        <div className="absolute top-[43%] left-[78%] text-xs text-gray-300">
          Udupi
        </div>

        <div className="absolute top-[68%] left-[10%] text-xs text-gray-300">
          Pumpwell
        </div>

        <div className="absolute top-[68%] left-[72%] text-xs text-gray-300">
          Moodbidri
        </div>

        <div className="absolute top-[83%] left-[10%] text-xs text-gray-300">
          Lalbagh
        </div>

        <div className="absolute top-[83%] left-[78%] text-xs text-gray-300">
          Kuloor
        </div>

        {/* MOVING BUSES */}
        {buses.map((bus) => {

          const congestion =
            getCongestion(bus.passengers);

          const eta =
            calculateETA(bus.left);

          return (

            <div
              key={bus.id}
              className="absolute transition-all duration-100"
              style={{
                top: `${bus.top}%`,
                left: `${bus.left}%`,
              }}
            >

              {/* glow */}
              <div className={`absolute inset-0 rounded-full ${bus.color} blur-xl opacity-60 animate-ping`} />

              {/* bus icon */}
              <div className={`relative w-6 h-6 rounded-full ${bus.color} border-2 border-white shadow-lg`} />

              {/* tooltip */}
              <div className="absolute top-8 left-1/2 -translate-x-1/2 bg-black/90 border border-white/10 px-4 py-3 rounded-2xl text-xs whitespace-nowrap min-w-[220px]">

                <p className="font-bold text-white mb-2">
                  🚍 {bus.route}
                </p>

                <div className="space-y-1">

                  <p className="text-cyan-300">
                    👥 Passengers:
                    {" "}
                    {bus.passengers}
                  </p>

                  <p className="text-yellow-300">
                    ⏱ ETA:
                    {" "}
                    {eta} mins
                  </p>

                  <p className="text-purple-300">
                    📍 Next Stop:
                    {" "}
                    {bus.nextStop}
                  </p>

                  <p className={congestion.color}>
                    🚦 Congestion:
                    {" "}
                    {congestion.label}
                  </p>

                </div>

              </div>

            </div>
          );
        })}

        {/* SIDE CONTROL PANEL */}
        <div className="absolute bottom-4 right-4 bg-black/80 border border-white/10 rounded-2xl p-4 w-[280px]">

          <h3 className="font-bold mb-4">
            📡 Network Intelligence
          </h3>

          <div className="space-y-3 text-sm">

            <div className="flex justify-between">
              <span>🚍 Active Buses</span>
              <span className="text-cyan-400">
                {buses.length}
              </span>
            </div>

            <div className="flex justify-between">
              <span>🟢 Low Congestion</span>
              <span className="text-green-400">
                {
                  buses.filter(
                    (b) =>
                      getCongestion(b.passengers)
                        .label === "Low"
                  ).length
                }
              </span>
            </div>

            <div className="flex justify-between">
              <span>🟡 Moderate</span>
              <span className="text-yellow-300">
                {
                  buses.filter(
                    (b) =>
                      getCongestion(b.passengers)
                        .label === "Moderate"
                  ).length
                }
              </span>
            </div>

            <div className="flex justify-between">
              <span>🔴 High</span>
              <span className="text-red-400">
                {
                  buses.filter(
                    (b) =>
                      getCongestion(b.passengers)
                        .label === "High"
                  ).length
                }
              </span>
            </div>

            <div className="border-t border-white/10 pt-3 mt-3">

              <p className="text-gray-400">
                Peak Hour Forecast
              </p>

              <p className="text-orange-400 mt-1">
                6 PM - 8 PM expected high demand
              </p>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}