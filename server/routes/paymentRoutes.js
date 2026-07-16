const express = require("express");

const {
  createRazorpayOrder,
  verifyPayment,
} = require("../controllers/paymentController");


const router = express.Router();



// ==========================================
// CREATE RAZORPAY ORDER
// POST /api/payment/create-order
// ==========================================

router.post(
  "/create-order",
  createRazorpayOrder
);




// ==========================================
// VERIFY RAZORPAY PAYMENT
// POST /api/payment/verify-payment
// ==========================================

router.post(
  "/verify-payment",
  verifyPayment
);




// ==========================================
// EXPORT ROUTER
// ==========================================

module.exports = router;