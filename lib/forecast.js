export function generateDailyForecast(route) {

  const forecast = [];

  for (let hour = 5; hour <= 23; hour++) {

    let passengers = 20;

    // 🌅 morning rush
    if (hour >= 7 && hour <= 10) {
      passengers += 45;
    }

    // 🌇 evening rush
    if (hour >= 17 && hour <= 20) {
      passengers += 55;
    }

    // 🏫 college/work routes
    if (
      route.includes("Surathkal") ||
      route.includes("Mangalore")
    ) {
      passengers += 15;
    }

    // 🎲 random realism
    passengers += Math.floor(Math.random() * 15);

    // 🚦 congestion level
    let congestion = "Low";

    if (passengers >= 80) {
      congestion = "High";
    } else if (passengers >= 50) {
      congestion = "Moderate";
    }

    forecast.push({
      time: `${hour}:00`,
      passengers,
      congestion,
    });
  }

  return forecast;
}