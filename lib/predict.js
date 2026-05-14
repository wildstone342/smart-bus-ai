export function predictBus(bus) {
  const hour = new Date().getHours();

  let score = bus.passengers;

  // 🕒 Time-based demand
  if (hour >= 7 && hour <= 10) score += 30;
  if (hour >= 17 && hour <= 20) score += 40;
  if (hour >= 12 && hour <= 14) score += 15;

  // 🚍 Route importance
  if (bus.route.includes("Mangalore")) score += 10;
  if (bus.route.includes("Udupi")) score += 5;

  // 📊 Load factor
  const ratio = bus.passengers / bus.capacity;

  if (ratio > 0.85) score += 25;
  else if (ratio > 0.6) score += 10;

  // 🎯 final decision
  let level = "NORMAL";
  let action = "✅ Normal Operation";

  if (score >= 80) {
    level = "CRITICAL";
    action = "🚨 Dispatch Extra Bus Immediately";
  } else if (score >= 55) {
    level = "HIGH";
    action = "⚠ Increase Bus Frequency";
  }

  return { score, level, action };
}