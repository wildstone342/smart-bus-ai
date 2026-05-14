"use client";

import { useEffect, useState } from "react";

export default function CameraAI({ onDetect }) {
  const [status, setStatus] = useState("AI Camera Initializing...");

  useEffect(() => {
    const interval = setInterval(() => {
      const detected = Math.random() > 0.6;

      if (detected) {
        setStatus("🚶 Passenger Detected");
        onDetect && onDetect();
      } else {
        setStatus("Scanning...");
      }
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-black/40 p-4 rounded-xl border border-white/10">
      <h2 className="font-bold mb-2">📸 AI Camera System</h2>
      <div className="h-40 bg-black flex items-center justify-center text-gray-400">
        LIVE CAMERA FEED (SIMULATED)
      </div>
      <p className="text-blue-300 mt-2">{status}</p>
    </div>
  );
}