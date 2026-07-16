const express = require("express");

const router = express.Router();

const {
  protect,
  adminOnly,
} = require("../middleware/authMiddleware");

const {
  getDashboard,
  getAllOrders,
  updateOrderStatus,
} = require("../controllers/adminController");

const {
  addProduct,
  updateProduct,
  deleteProduct,
} = require("../controllers/productController");

// ==========================================
// DASHBOARD
// ==========================================

router.get(
  "/dashboard",
  protect,
  adminOnly,
  getDashboard
);

// ==========================================
// PRODUCTS
// ==========================================

// Add Product

router.post(
  "/products",
  protect,
  adminOnly,
  addProduct
);

// Update Product

router.put(
  "/products/:id",
  protect,
  adminOnly,
  updateProduct
);

// Delete Product

router.delete(
  "/products/:id",
  protect,
  adminOnly,
  deleteProduct
);

// ==========================================
// ORDERS
// ==========================================

// Get All Orders

router.get(
  "/orders",
  protect,
  adminOnly,
  getAllOrders
);

// Update Order Status

router.put(
  "/orders/:id",
  protect,
  adminOnly,
  updateOrderStatus
);

// ==========================================
// EXPORT
// ==========================================

module.exports = router;