"use client";

import { useEffect, useState } from "react";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

export default function AnalyticsGraph() {
  const [data, setData] = useState([]);

  // generate initial data
  useEffect(() => {
    const initial = [];

    for (let i = 0; i < 10; i++) {
      initial.push({
        time: `${i + 1}`,
        passengers: Math.floor(Math.random() * 100),
      });
    }

    setData(initial);

    // update graph live
    const interval = setInterval(() => {
      setData((prev) => {
        const updated = [...prev.slice(1)];

        updated.push({
          time: `${Number(prev[prev.length - 1].time) + 1}`,
          passengers: Math.floor(Math.random() * 100),
        });

        return updated;
      });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-5">

      <h2 className="text-xl font-bold mb-4">
        📈 Live Passenger Analytics
      </h2>

      <div className="w-full h-72">

        <ResponsiveContainer width="100%" height="100%">

          <LineChart data={data}>

            <CartesianGrid strokeDasharray="3 3" stroke="#333" />

            <XAxis dataKey="time" stroke="#999" />

            <YAxis stroke="#999" />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="passengers"
              stroke="#00ffcc"
              strokeWidth={3}
              dot={false}
              isAnimationActive={true}
            />

          </LineChart>

        </ResponsiveContainer>

      </div>

    </div>
  );
}