import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import {
  createRazorpayOrder,
  verifyPayment,
  paymentSuccess,
  paymentFailed,
} from "../services/paymentService";

import "../styles/payment.css";

function Payment() {
  const navigate = useNavigate();
  const location = useLocation();

  const [loading, setLoading] = useState(false);

  const {
    orderId = "",
    trackingId = "",
    amount = 0,
    products = [],
    customer = {},
  } = location.state || {};

  // ======================================
  // SEND WHATSAPP MESSAGE
  // ======================================

  const sendWhatsApp = (phone, message) => {
    if (!phone) return;

    const cleanPhone = phone.replace(/\D/g, "");

    const url = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(
      message
    )}`;

    window.open(url, "_blank");
  };

  // ======================================
  // SEND SUCCESS MESSAGES
  // ======================================

  const sendSuccessMessage = () => {
    const productList = products
      .map((item) => item.name)
      .join(", ");

    const customerMessage = `
TOXIC STORE BY PRJ

✅ Payment Successful

Order ID:
${trackingId}

Products:
${productList}

Amount:
₹${amount}

Thank You ❤️

Track your order anytime.
`;

    sendWhatsApp(customer.phone, customerMessage);

    const adminMessage = `
🔔 NEW ORDER RECEIVED

TOXIC STORE BY PRJ

Order ID:
${trackingId}

Customer:
${customer.name}

Phone:
${customer.phone}

Address:
${customer.address}

Products:
${productList}

Amount:
₹${amount}

Payment:
SUCCESS

Please Pack Order.
`;

    // Replace with your admin WhatsApp number
    sendWhatsApp("919876543210", adminMessage);
  };

  // ======================================
  // START PAYMENT
  // ======================================

  const startPayment = async () => {
    try {
      setLoading(true);

      if (!window.Razorpay) {
        alert("Payment Gateway Loading Failed");
        return;
      }

      const razorpayOrder = await createRazorpayOrder(amount);

      const options = {
        key: process.env.REACT_APP_RAZORPAY_KEY,

        amount: razorpayOrder.amount,

        currency: "INR",

        name: "TOXIC STORE BY PRJ",

        description: "Men's Fashion Order",

        order_id: razorpayOrder.id,

        prefill: {
          name: customer.name || "",
          contact: customer.phone || "",
        },

        theme: {
          color: "#e50914",
        },

        handler: async (response) => {
          try {
            await verifyPayment({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            });

            await paymentSuccess(orderId, {
              razorpayOrderId: response.razorpay_order_id,
              razorpayPaymentId: response.razorpay_payment_id,
              razorpaySignature: response.razorpay_signature,
            });

            sendSuccessMessage();

            navigate(`/track-order/${trackingId}`);
          } catch (error) {
            console.error("Payment Verification Error:", error);

            navigate("/payment-failed");
          }
        },

        modal: {
          ondismiss: async () => {
            try {
              await paymentFailed(
                orderId,
                "Payment cancelled by user"
              );
            } catch (error) {
              console.error(error);
            }

            navigate("/payment-failed");
          },
        },
      };

      const razorpay = new window.Razorpay(options);

      razorpay.open();
    } catch (error) {
      console.error("Payment Error:", error);

      navigate("/payment-failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="payment-page">
      <h1>TOXIC STORE BY PRJ</h1>

      <div className="payment-box">
        <h2>Order ID</h2>

        <h1>{trackingId}</h1>

        <h3>Products</h3>

        {products.map((item) => (
          <div
            className="payment-product"
            key={item._id || item.product || item.name}
          >
            <img
              src={item.image}
              alt={item.name}
            />

            <p>{item.name}</p>
          </div>
        ))}

        <h2>Amount : ₹ {amount}</h2>

        <div className="cod">
          Cash On Delivery
          <span> ❌ Not Available </span>
        </div>

        <button
          className="pay-btn"
          onClick={startPayment}
          disabled={loading}
        >
          {loading ? "Processing..." : "Pay Now"}
        </button>
      </div>
    </div>
  );
}

export default Payment;