import API from "./api";

// ==========================================
// REGISTER USER
// ==========================================

export const registerUser = async (formData) => {
  const response = await API.post(
    "/users/register",
    formData
  );

  return response.data;
};

// ==========================================
// LOGIN USER
// ==========================================

export const loginUser = async (formData) => {
  const response = await API.post(
    "/users/login",
    formData
  );

  return response.data;
};

// ==========================================
// SAVE LOGIN
// ==========================================

export const saveLogin = (token, user) => {
  localStorage.setItem("token", token);

  localStorage.setItem(
    "user",
    JSON.stringify(user)
  );
};

// ==========================================
// LOGOUT USER
// ==========================================

export const logoutUser = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
};

// ==========================================
// GET CURRENT USER
// ==========================================

export const getCurrentUser = () => {
  const user = localStorage.getItem("user");

  return user ? JSON.parse(user) : null;
};

// ==========================================
// CHECK LOGIN
// ==========================================

export const isLoggedIn = () => {
  return !!localStorage.getItem("token");
};