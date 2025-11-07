import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  customerName: {
    type: String,
    required: true,
  },
  customerPhone: {
    type: Number,
    required: true,
  },
  OrderItems: [{ type: mongoose.Schema.Types.ObjectId, ref: "menu" }],
  totalAmount: {
    type: Number,
    required: true,
  },
  status: {
    type: String,
    enum: ["placed", "preparing", "delivered", "cancelled"],
    default: "placed",
  },
  orderDate: {
    type: Date,

    default: Date.now,
  },
});

export default mongoose.model("order", orderSchema);
