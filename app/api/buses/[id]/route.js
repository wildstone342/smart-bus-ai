import connectDB from "@/lib/mongodb";
import Bus from "@/models/Bus";

// ➕ ADD PASSENGER
export async function POST(req, { params }) {
  await connectDB();

  const bus = await Bus.findById(params.id);

  if (!bus) {
    return Response.json({ message: "Bus not found" });
  }

  bus.passengers += 1;

  await bus.save();

  return Response.json(bus);
}

// ➖ REMOVE PASSENGER
export async function DELETE(req, { params }) {
  await connectDB();

  const bus = await Bus.findById(params.id);

  if (!bus) {
    return Response.json({ message: "Bus not found" });
  }

  bus.passengers = Math.max(0, bus.passengers - 1);

  await bus.save();

  return Response.json(bus);
}