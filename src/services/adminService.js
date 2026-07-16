import API from "./api";

// ==========================================
// DASHBOARD
// ==========================================

export const getDashboard = async () => {
  const response = await API.get("/admin/dashboard");

  return response.data;
};

// ==========================================
// ALL ORDERS
// ==========================================

export const getAllOrders = async () => {
  const response = await API.get("/admin/orders");

  return response.data;
};

// ==========================================
// UPDATE ORDER STATUS
// ==========================================

export const updateOrderStatus = async (
  id,
  status
) => {
  const response = await API.put(
    `/admin/orders/${id}`,
    {
      status,
    }
  );

  return response.data;
};