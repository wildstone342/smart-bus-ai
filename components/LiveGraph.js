"use client";

import { LineChart, Line, XAxis, YAxis } from "recharts";
import { useEffect, useState } from "react";

export default function LiveGraph() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setData(prev => [
        ...prev.slice(-6),
        {
          time: new Date().toLocaleTimeString(),
          value: Math.floor(30 + Math.random() * 60)
        }
      ]);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="mt-6 bg-white/5 p-4 rounded-xl">
      <LineChart width={400} height={200} data={data}>
        <XAxis dataKey="time" />
        <YAxis />
        <Line dataKey="value" stroke="#00ffcc" />
      </LineChart>
    </div>
  );
}