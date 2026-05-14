"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

import { generateDailyForecast } from "@/lib/forecast";

export default function ForecastGraph({ route }) {

  const data = generateDailyForecast(route);

  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-5">

      <h2 className="text-xl font-bold mb-4">
        📈 24-Hour Passenger Forecast
      </h2>

      <p className="text-gray-400 mb-4">
        {route}
      </p>

      <div className="w-full h-72">

        <ResponsiveContainer width="100%" height="100%">

          <LineChart data={data}>

            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#333"
            />

            <XAxis
              dataKey="time"
              stroke="#aaa"
            />

            <YAxis stroke="#aaa" />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="passengers"
              stroke="#00e0ff"
              strokeWidth={3}
              dot={false}
            />

          </LineChart>

        </ResponsiveContainer>

      </div>

      {/* forecast list */}
      <div className="mt-5 grid grid-cols-2 gap-2">

        {data.slice(0, 6).map((item, index) => (

          <div
            key={index}
            className="bg-black/30 rounded-lg p-2 text-sm"
          >

            <p>{item.time}</p>

            <p className="text-cyan-400">
              {item.passengers} passengers
            </p>

            <p
              className={
                item.congestion === "High"
                  ? "text-red-400"
                  : item.congestion === "Moderate"
                  ? "text-yellow-300"
                  : "text-green-400"
              }
            >
              {item.congestion}
            </p>

          </div>
        ))}

      </div>

    </div>
  );
}