const express = require("express");

const router = express.Router();



const {

  createOrder,

  getAllOrders,

  getOrderById,

  getOrderByTracking,

  updatePaymentStatus,

  updateTracking

} = require("../controllers/orderController");



const {

  protect,

  adminOnly

} = require("../middleware/authMiddleware");







// ==========================================
// CREATE ORDER
// POST /api/orders
// ==========================================

router.post(

  "/",

  createOrder

);








// ==========================================
// GET ALL ORDERS ADMIN
// GET /api/orders/admin/all
// ==========================================

router.get(

  "/admin/all",

  protect,

  adminOnly,

  getAllOrders

);








// ==========================================
// GET ORDER BY TRACKING ID
// GET /api/orders/tracking/:trackingId
// ==========================================

router.get(

  "/tracking/:trackingId",

  getOrderByTracking

);








// ==========================================
// GET ORDER BY ORDER ID
// GET /api/orders/:orderId
// ==========================================

router.get(

  "/:orderId",

  getOrderById

);








// ==========================================
// UPDATE PAYMENT STATUS
// PUT /api/orders/payment/:id
// ==========================================

router.put(

  "/payment/:id",

  protect,

  updatePaymentStatus

);








// ==========================================
// UPDATE TRACKING STATUS ADMIN
// PUT /api/orders/tracking/:id
// ==========================================

router.put(

  "/tracking/:id",

  protect,

  adminOnly,

  updateTracking

);







module.exports = router;