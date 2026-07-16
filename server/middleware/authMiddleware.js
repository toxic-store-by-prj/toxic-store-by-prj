const express = require("express");

const router = express.Router();

const {
  createOrder,
  getOrderById,
  getOrderByTracking,
  updatePaymentStatus,
  updateTracking,
} = require("../controllers/orderController");

const {
  protect,
  adminOnly,
} = require("../middleware/authMiddleware");

// ==========================================
// CREATE ORDER
// ==========================================

router.post("/", createOrder);

// ==========================================
// GET ORDER BY TRACKING ID
// Example:
// /api/orders/tracking/DTDC123456789
// ==========================================

router.get(
  "/tracking/:trackingId",
  getOrderByTracking
);

// ==========================================
// GET ORDER BY ORDER ID
// Example:
// /api/orders/PRJ10001
// ==========================================

router.get(
  "/:orderId",
  getOrderById
);

// ==========================================
// UPDATE PAYMENT STATUS
// ==========================================

router.put(
  "/payment/:id",
  protect,
  updatePaymentStatus
);

// ==========================================
// UPDATE TRACKING
// ==========================================

router.put(
  "/tracking/:id",
  protect,
  adminOnly,
  updateTracking
);

// ==========================================
// EXPORT
// ==========================================

module.exports = router;