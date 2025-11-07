import { asyncHandler } from "../Utils/asyncHandler.js";
import orderModel from "../Models/order.js";
import MenuModel from "../Models/menu.js";

export const createOrder = asyncHandler(async (req, res) => {
  const { menu_id } = req.body;

  const { customer } = req;
  const orderItem = await MenuModel.find({ _id: menu_id }).select("price");

  const order = orderModel({
    customerName: customer.name,
    OrderItems: orderItem[0]._id,
    customerPhone: customer.phone,
    totalAmount: orderItem[0].toObject().price,
  });
  const newOrder = await order.save();
  res.status(200).json({ newOrder: newOrder, message: "Order placed" });
});

export const getAllOrders = asyncHandler(async (req, res) => {
  const orders = await orderModel.find();

  if (!orders.length)
    return res.status(200).json({ message: "no order found" });

  return res.status(200).json(orders);
});

export const updateOrder = asyncHandler(async (req, res) => {
  const { status } = req.body;
  console.log(status);

  const updatedOrder = await orderModel.findByIdAndUpdate(req.params.id, {
    status: status,
  });
  if (!updatedOrder)
    return res.status(400).json({ message: "order not found" });

  res.status(200).json(updatedOrder);
});

export const cancelOrder = asyncHandler(async (req, res) => {
  const cancelOrder = await orderModel.findByIdAndUpdate(req.params.id, {
    status: "Cancelled",
  });
  if (!cancelOrder.length)
    return res.status(400).json({ message: "Order not found" });
  res.status(200).json({ message: "order cancelled" });
});

export const findOrderById = asyncHandler(async (req, res) => {
  const order = await orderModel.find(req.params.id);
  if (!order.length)
    return res.status(400).json({ message: "Order not Found" });
  res.status(200).json(order);
});
