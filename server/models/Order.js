const mongoose = require("mongoose");



const orderSchema = new mongoose.Schema(

{

// ==========================================
// ORDER DETAILS
// ==========================================

orderId: {

  type:String,

  unique:true,

  required:true,

  trim:true

},




// ==========================================
// CUSTOMER
// ==========================================

customer:{


  name:{

    type:String,

    required:true,

    trim:true

  },


  phone:{

    type:String,

    required:true,

    trim:true

  },


  email:{

    type:String,

    default:""

  },


  address:{

    type:String,

    required:true

  },


  pincode:{

    type:String,

    required:true

  }


},






// ==========================================
// PRODUCTS
// ==========================================


products:[

{

product:{


type:
mongoose.Schema.Types.ObjectId,


ref:"Product",


required:false


},



productCode:{

type:String,

default:""

},



name:{

type:String,

required:true

},



image:{

type:String,

default:""

},



category:{

type:String,

default:""

},



price:{

type:Number,

required:true

},



quantity:{

type:Number,

default:1

}



}

],






// ==========================================
// AMOUNT
// ==========================================


amount:{


type:Number,

required:true,

min:0


},






// ==========================================
// PAYMENT
// ==========================================


paymentMethod:{


type:String,


default:"ONLINE",


enum:[

"ONLINE",

"UPI",

"CARD",

"NETBANKING"

]


},




paymentStatus:{


type:String,


default:"PENDING",


enum:[

"PENDING",

"SUCCESS",

"FAILED"

]


},







// ==========================================
// ORDER STATUS
// ==========================================


status:{


type:String,


default:"WAITING PAYMENT",


enum:[

"WAITING PAYMENT",

"PAYMENT SUCCESS",

"PACKED",

"SHIPPED",

"OUT FOR DELIVERY",

"DELIVERED",

"CANCELLED"

]


},







// ==========================================
// TRACKING
// ==========================================


trackingId:{


type:String,


unique:true,


trim:true


},






// ==========================================
// RAZORPAY
// ==========================================


razorpayOrderId:{

type:String,

default:""

},



razorpayPaymentId:{

type:String,

default:""

},



razorpaySignature:{

type:String,

default:""

}




},


{

timestamps:true

}



);






// ==========================================
// INDEX
// ==========================================


orderSchema.index({

orderId:1

});


orderSchema.index({

trackingId:1

});







module.exports =
mongoose.model(
"Order",
orderSchema
);