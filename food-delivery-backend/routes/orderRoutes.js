import express from "express";
import {
  placeOrder,
  getMyOrders,
  updateStatus
} from "../controllers/orderController.js";

import { protect, adminOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

// user routes
router.post("/", protect, placeOrder);
router.get("/", protect, getMyOrders);

// admin route
router.put("/:id", protect, adminOnly, updateStatus);

export default router;