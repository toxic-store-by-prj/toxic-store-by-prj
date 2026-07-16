const Razorpay = require("razorpay");
const crypto = require("crypto");



// ==========================================
// RAZORPAY INSTANCE
// ==========================================

const razorpay = new Razorpay({

  key_id:
  process.env.RAZORPAY_KEY_ID,


  key_secret:
  process.env.RAZORPAY_KEY_SECRET

});






// ==========================================
// CREATE RAZORPAY ORDER
// POST /api/payment/create
// ==========================================

const createRazorpayOrder = async(req,res)=>{


try{


const { amount } = req.body;



if(!amount || Number(amount)<=0){


return res.status(400).json({

success:false,

message:
"Invalid payment amount"

});


}





const options = {


amount:
Math.round(
Number(amount)*100
),


currency:
"INR",


receipt:
`PRJ-${Date.now()}`



};






const order =
await razorpay.orders.create(
options
);






res.status(200).json({


success:true,


id:
order.id,


amount:
order.amount,


currency:
order.currency,


order



});





}
catch(error){


console.error(
"Razorpay Create Error:",
error.message
);



res.status(500).json({


success:false,


message:
"Razorpay order creation failed"


});


}


};








// ==========================================
// VERIFY RAZORPAY PAYMENT
// POST /api/payment/verify
// ==========================================

const verifyPayment = async(req,res)=>{


try{


const {

razorpay_order_id,

razorpay_payment_id,

razorpay_signature


}=req.body;






if(
!razorpay_order_id ||
!razorpay_payment_id ||
!razorpay_signature
){


return res.status(400).json({


success:false,


message:
"Payment information missing"


});


}






const body =

razorpay_order_id

+

"|"

+

razorpay_payment_id;







const expectedSignature =

crypto

.createHmac(

"sha256",

process.env.RAZORPAY_KEY_SECRET

)

.update(body)

.digest("hex");







if(
expectedSignature !==
razorpay_signature
){



return res.status(400).json({


success:false,


message:
"Invalid Payment Signature"


});


}







res.status(200).json({


success:true,


message:
"Payment Verified Successfully",


payment:{


orderId:
razorpay_order_id,


paymentId:
razorpay_payment_id,


signature:
razorpay_signature


}



});





}
catch(error){


console.error(
"Payment Verify Error:",
error.message
);



res.status(500).json({


success:false,


message:
"Payment Verification Failed"


});


}


};








module.exports = {


createRazorpayOrder,


verifyPayment


};