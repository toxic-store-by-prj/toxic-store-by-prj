// WhatsApp Message Service

export const sendWhatsApp = (phone, message) => {

  const whatsappNumber = phone.replace(/\D/g, "");

  const url =
    `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;


  window.open(url, "_blank");

};





// Customer Order Message

export const customerOrderMessage = (order)=>{


return `

TOXIC STORE BY PRJ 🔥


Thank you for your order ❤️


Order ID:
${order.orderId}


Payment:
${order.paymentStatus}


Amount:
₹ ${order.amount}


Your order is being processed.


Track Your Order:
https://yourwebsite.com/track-order


`;

};






// Admin Order Message

export const adminOrderMessage = (order)=>{


return `

NEW ORDER RECEIVED 🔥


TOXIC STORE BY PRJ


Order ID:
${order.orderId}


Customer:
${order.customer.name}


Phone:
${order.customer.phone}


Address:
${order.customer.address}


Amount:
₹ ${order.amount}


Payment:
${order.paymentStatus}


`;

};