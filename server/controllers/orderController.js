const Order = require("../models/Order");

// ==========================================
// GENERATE ORDER ID
// ==========================================

const generateOrderId = () => {
  return `PRJ${Date.now().toString().slice(-8)}`;
};

// ==========================================
// CREATE ORDER
// ==========================================

const createOrder = async (req, res) => {
  try {
    const order = await Order.create({
      ...req.body,
      orderId: generateOrderId(),
      trackingId: null,
    });

    return res.status(201).json({
      success: true,
      message: "Order Created Successfully",
      order,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================================
// GET ALL ORDERS (ADMIN)
// ==========================================

const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find().sort({
      createdAt: -1,
    });

    return res.status(200).json({
      success: true,
      count: orders.length,
      orders,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================================
// GET ORDER BY ORDER ID
// ==========================================

const getOrderById = async (req, res) => {
  try {
    const order = await Order.findOne({
      orderId: req.params.orderId,
    });

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order Not Found",
      });
    }

    return res.status(200).json({
      success: true,
      order,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================================
// GET ORDER BY TRACKING ID
// ==========================================

const getOrderByTracking = async (req, res) => {
  try {
    const order = await Order.findOne({
      trackingId: req.params.trackingId,
    });

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Tracking ID Not Found",
      });
    }

    return res.status(200).json({
      success: true,
      order,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================================
// UPDATE PAYMENT STATUS
// ==========================================

const updatePaymentStatus = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order Not Found",
      });
    }

    order.paymentStatus =
      req.body.paymentStatus || order.paymentStatus;

    order.status =
      req.body.status || order.status;

    order.razorpayOrderId =
      req.body.razorpayOrderId || order.razorpayOrderId;

    order.razorpayPaymentId =
      req.body.razorpayPaymentId || order.razorpayPaymentId;

    order.razorpaySignature =
      req.body.razorpaySignature || order.razorpaySignature;

    await order.save();

    return res.status(200).json({
      success: true,
      message: "Payment Updated Successfully",
      order,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================================
// UPDATE TRACKING STATUS (ADMIN)
// ==========================================

const updateTracking = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: "Order Not Found",
      });
    }

    if (req.body.trackingId) {
      order.trackingId = req.body.trackingId;
    }

    if (req.body.status) {
      order.status = req.body.status;
    }

    await order.save();

    return res.status(200).json({
      success: true,
      message: "Tracking Updated Successfully",
      order,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ==========================================
// EXPORT CONTROLLERS
// ==========================================

module.exports = {
  createOrder,
  getAllOrders,
  getOrderById,
  getOrderByTracking,
  updatePaymentStatus,
  updateTracking,
};