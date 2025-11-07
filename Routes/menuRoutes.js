import express from "express";
const router = express.Router();
import {
  createMenu,
  getMenu,
  updateMenuById,
  deleteMenuById,
  getMenuByRestaurant,
  getPaginatedMenu,
} from "../Controller/menuController.js";

import { logger } from "../Middleware/logger.js";
import { upload } from "../Middleware/multer.js";

// create menu and get menu routes
router.get("/", logger, getPaginatedMenu);
router.post("/", logger, upload.single("image"), createMenu);
router.get("/", logger, getMenu);
router.get("/:restaurantId", logger, getMenuByRestaurant);

// update and delete

router.put("/:id", logger, updateMenuById);
router.delete("/:id", logger, deleteMenuById);

export default router;
