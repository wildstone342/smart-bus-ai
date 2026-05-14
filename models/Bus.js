import mongoose from "mongoose";

const BusSchema = new mongoose.Schema({
  route: String,
  passengers: Number,
  capacity: Number,
  status: String,
});

export default mongoose.models.Bus || mongoose.model("Bus", BusSchema);