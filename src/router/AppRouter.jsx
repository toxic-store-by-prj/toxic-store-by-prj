import { Routes, Route } from "react-router-dom";


// ================= MAIN =================

import Home from "../pages/Home";
import Category from "../pages/Category";
import ProductDetails from "../pages/ProductDetails";


// ================= SHOPPING =================

import Cart from "../pages/Cart";
import Checkout from "../pages/Checkout";
import Payment from "../pages/Payment";
import PaymentFailed from "../pages/PaymentFailed";


// ================= USER =================

import Wishlist from "../pages/Wishlist";
import Login from "../pages/Login";
import Register from "../pages/Register";
import TrackOrder from "../pages/TrackOrder";


// ================= ADMIN =================

import AdminLogin from "../pages/AdminLogin";

import Dashboard from "../admin/Dashboard";
import Products from "../admin/Products";
import Orders from "../admin/Orders";


// ================= COMPONENT =================

import ProtectedRoute from "../components/ProtectedRoute";


// ================= ERROR =================

import NotFound from "../pages/NotFound";





function AppRouter(){


return(


<Routes>



{/* ================= HOME ================= */}


<Route

path="/"

element={<Home />}

/>






{/* ================= CATEGORY ================= */}


<Route

path="/category/:category"

element={<Category />}

/>







{/* ================= PRODUCT ================= */}


<Route

path="/product/:id"

element={<ProductDetails />}

/>








{/* ================= SHOP ================= */}


<Route

path="/cart"

element={<Cart />}

/>



<Route

path="/checkout"

element={<Checkout />}

/>



<Route

path="/payment"

element={<Payment />}

/>



<Route

path="/payment-failed"

element={<PaymentFailed />}

/>








{/* ================= USER ================= */}


<Route

path="/wishlist"

element={<Wishlist />}

/>



<Route

path="/login"

element={<Login />}

/>



<Route

path="/register"

element={<Register />}

/>



<Route

path="/track-order/:id?"

element={<TrackOrder />}

/>









{/* ================= ADMIN LOGIN ================= */}


<Route

path="/admin-login"

element={<AdminLogin />}

/>









{/* ================= ADMIN DASHBOARD ================= */}



<Route

path="/admin"

element={

<ProtectedRoute>

<Dashboard />

</ProtectedRoute>

}

/>







<Route

path="/admin/products"

element={

<ProtectedRoute>

<Products />

</ProtectedRoute>

}

/>







<Route

path="/admin/orders"

element={

<ProtectedRoute>

<Orders />

</ProtectedRoute>

}

/>










{/* ================= 404 ================= */}



<Route

path="*"

element={<NotFound />}

/>



</Routes>


);


}



export default AppRouter;