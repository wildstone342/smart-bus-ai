"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

const data = [
  { time: "6AM", demand: 30 },
  { time: "8AM", demand: 80 },
  { time: "10AM", demand: 60 },
  { time: "12PM", demand: 40 },
  { time: "3PM", demand: 55 },
  { time: "6PM", demand: 90 },
];

export default function DemandGraph() {
  return (
    <div className="bg-black mt-6 p-4 rounded-xl">
      <h2 className="text-xl mb-4 text-white">
        📊 Passenger Demand Prediction
      </h2>

      <LineChart width={500} height={300} data={data}>
        <CartesianGrid stroke="#444" />
        <XAxis dataKey="time" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="demand" stroke="#00ff99" />
      </LineChart>
    </div>
  );
}