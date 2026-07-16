import { Routes, Route } from "react-router-dom";

// =========================
// USER PAGES
// =========================
import Home from "./pages/Home";
import Category from "./pages/Category";
import ProductDetails from "./pages/ProductDetails";
import Wishlist from "./pages/Wishlist";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Payment from "./pages/Payment";
import PaymentSuccess from "./pages/PaymentSuccess";
import PaymentFailed from "./pages/PaymentFailed";

import Login from "./pages/Login";
import Register from "./pages/Register";
import TrackOrder from "./pages/TrackOrder";
import NotFound from "./pages/NotFound";


// =========================
// ADMIN PAGES
// =========================
import AdminLogin from "./admin/AdminLogin";
import Dashboard from "./admin/Dashboard";
import Products from "./admin/Products";
import Orders from "./admin/Orders";


// =========================
// COMPONENTS
// =========================
import ProtectedRoute from "./components/ProtectedRoute";


function App() {

return (

<Routes>


{/* Public Routes */}

<Route 
path="/" 
element={<Home />} 
/>


<Route 
path="/category/:category" 
element={<Category />} 
/>


<Route 
path="/product/:id" 
element={<ProductDetails />} 
/>


<Route 
path="/wishlist" 
element={<Wishlist />} 
/>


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


{/* Payment Status */}

<Route
path="/payment-success"
element={<PaymentSuccess />}
/>


<Route
path="/payment-failed"
element={<PaymentFailed />}
/>



{/* Track Order */}

<Route 
path="/track-order" 
element={<TrackOrder />} 
/>


<Route 
path="/track-order/:id" 
element={<TrackOrder />} 
/>



{/* Authentication */}

<Route 
path="/login" 
element={<Login />} 
/>


<Route 
path="/register" 
element={<Register />} 
/>



{/* Admin */}

<Route 
path="/admin-login" 
element={<AdminLogin />} 
/>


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



{/* 404 */}

<Route 
path="*" 
element={<NotFound />} 
/>


</Routes>

);

}


export default App;