import express from "express";
import { logger } from "../Middleware/logger.js";
const router = express.Router();
import {
  getAllCustomer,
  createCustomer,
  updateCustomer,
  deleteCustomer,
  refreshToken,
  customerLogout,
} from "../Controller/customerController.js";

router.post("/", logger, createCustomer);
router.get("/", logger, getAllCustomer);
router.put("/:id", logger, updateCustomer);
router.delete("/:id", logger, deleteCustomer);
router.post("/refresh-token", logger, refreshToken);
router.delete("/logout", logger, customerLogout);

export default router;
