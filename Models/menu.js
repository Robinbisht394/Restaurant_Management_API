import mongoose from "mongoose";

const menuSchema = new mongoose.Schema(
  {
    restaurantId: {
      type: String,
      required: true,
      index: true,
    },
    name: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    isVeg: {
      type: Boolean,
      required: true,
    },
    isNonVeg: {
      type: Boolean,
    },
    currency: {
      type: String,
      required: true,
    },
    isAvailable: {
      type: Boolean,
      required: true,
    },
    preparationTime: {
      type: String,
      required: true,
    },
    ingredients: [{ type: String }],
    imageUrl: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model("menu", menuSchema);
