import mongoose from "mongoose";

const restaurantSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  image: String,
  rating: {
    type: Number,
    default: 0
  },
  deliveryTime: String,
  cuisine: String
}, { timestamps: true });

export default mongoose.model("Restaurant", restaurantSchema);