import express from "express";
const router = express.Router();
import {
  createOrder,
  getAllOrders,
  updateOrder,
  cancelOrder,
  findOrderById,
} from "../controller/orderController.js";
import authMiddleware from "../Middleware/authMiddleware.js";

router.post("/", authMiddleware, createOrder);
router.get("/", getAllOrders);
router.route("/:id").put(updateOrder);
router.put("/cancel/:id", cancelOrder);
router.get("order/:id", findOrderById);

export default router;
