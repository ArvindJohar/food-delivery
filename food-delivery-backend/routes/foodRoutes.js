import express from "express";
import {
  addFood,
  getAllFood,
  getFoodByRestaurant,
  updateFood,
  deleteFood
} from "../controllers/foodController.js";

import { protect } from "../middleware/authMiddleware.js";
import { adminOnly } from "../middleware/adminMiddleware.js";

const router = express.Router();

router.get("/", getAllFood);
router.get("/restaurant/:id", getFoodByRestaurant);

router.post("/", protect, adminOnly, addFood);

router.put("/:id", protect, adminOnly, updateFood);
router.delete("/:id", protect, adminOnly, deleteFood);

export default router;