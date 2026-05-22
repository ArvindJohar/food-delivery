import express from "express";
import {
  createRestaurant,
  getRestaurants,
  getRestaurantById
} from "../controllers/restaurantController.js";

import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

// PUBLIC
router.get("/", getRestaurants);
router.get("/:id", getRestaurantById);

// ADMIN ONLY
router.post("/", protect, adminOnly, createRestaurant);

export default router;