import API from "./api";

// ==========================================
// CREATE ORDER
// ==========================================

export const createOrderAPI = async (orderData) => {
  try {
    const response = await API.post("/orders", orderData);
    return response.data;
  } catch (error) {
    console.error("Create Order API Error:", error);
    throw error;
  }
};

// ==========================================
// GET ALL ORDERS (ADMIN)
// ==========================================

export const getAllOrdersAPI = async () => {
  try {
    const response = await API.get("/orders");
    return response.data;
  } catch (error) {
    console.error("Get All Orders API Error:", error);
    throw error;
  }
};

// ==========================================
// GET ORDER BY ORDER ID
// ==========================================

export const getOrderAPI = async (orderId) => {
  try {
    const response = await API.get(`/orders/${orderId}`);
    return response.data;
  } catch (error) {
    console.error("Get Order API Error:", error);
    throw error;
  }
};

// ==========================================
// GET ORDER BY TRACKING ID
// ==========================================

export const getOrderByTrackingAPI = async (trackingId) => {
  try {
    const response = await API.get(`/orders/tracking/${trackingId}`);
    return response.data;
  } catch (error) {
    console.error("Tracking API Error:", error);
    throw error;
  }
};

// ==========================================
// UPDATE PAYMENT STATUS
// ==========================================

export const updatePaymentStatusAPI = async (
  orderId,
  paymentData
) => {
  try {
    const response = await API.put(
      `/orders/payment/${orderId}`,
      paymentData
    );

    return response.data;
  } catch (error) {
    console.error("Payment Update API Error:", error);
    throw error;
  }
};

// ==========================================
// UPDATE TRACKING / STATUS (ADMIN)
// ==========================================

export const updateTrackingAPI = async (
  orderId,
  trackingData
) => {
  try {
    const response = await API.put(
      `/orders/tracking/${orderId}`,
      trackingData
    );

    return response.data;
  } catch (error) {
    console.error("Tracking Update API Error:", error);
    throw error;
  }
};