export function generatePrediction(bus) {

  const now = new Date();

  const hour = now.getHours();

  const day = now.toLocaleDateString("en-US", {
    weekday: "long",
  });

  let occupancy = Math.floor(
    (bus.passengers / bus.capacity) * 100
  );

  let delay = 2;

  let congestion = "Low";

  let crowd = "Low";

  // 🕒 peak hour logic
  if (hour >= 7 && hour <= 10) {
    occupancy += 20;
    delay += 4;
  }

  if (hour >= 17 && hour <= 20) {
    occupancy += 25;
    delay += 5;
  }

  // 📅 weekday logic
  if (
    day !== "Saturday" &&
    day !== "Sunday"
  ) {
    occupancy += 10;
  }

  // 🚍 popular route logic
  if (
    bus.route.includes("Mangalore") ||
    bus.route.includes("Surathkal")
  ) {
    occupancy += 10;
  }

  // limit occupancy
  if (occupancy > 100) occupancy = 100;

  // 📊 crowd classification
  if (occupancy >= 80) {
    crowd = "High";
    congestion = "High";
  } else if (occupancy >= 50) {
    crowd = "Medium";
    congestion = "Moderate";
  }

  return {
    day,
    hour,
    occupancy,
    delay,
    congestion,
    crowd,
  };
}