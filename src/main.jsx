import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./App";

import { AuthProvider } from "./context/AuthContext";
import { AdminProvider } from "./context/AdminContext";
import { CartProvider } from "./context/CartContext";
import { WishlistProvider } from "./context/WishlistContext";
import { OrderProvider } from "./context/OrderContext";

import "./index.css";

ReactDOM.createRoot(
  document.getElementById("root")
).render(
  <React.StrictMode>
    <BrowserRouter>

      <AuthProvider>

        <AdminProvider>

          <CartProvider>

            <WishlistProvider>

              <OrderProvider>

                <App />

              </OrderProvider>

            </WishlistProvider>

          </CartProvider>

        </AdminProvider>

      </AuthProvider>

    </BrowserRouter>
  </React.StrictMode>
);