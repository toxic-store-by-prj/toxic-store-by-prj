// ======================================
// IMPORTS
// ======================================

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");




// ======================================
// ROUTES
// ======================================

const productRoutes =
require("./routes/productRoutes");


const userRoutes =
require("./routes/userRoutes");


const orderRoutes =
require("./routes/orderRoutes");


const paymentRoutes =
require("./routes/paymentRoutes");


const adminRoutes =
require("./routes/adminRoutes");






// ======================================
// EXPRESS APP
// ======================================

const app = express();






// ======================================
// SECURITY
// ======================================

app.use(
  helmet()
);






// ======================================
// CORS
// ======================================

app.use(

  cors({

    origin:
    process.env.FRONTEND_URL ||
    "http://localhost:5173",


    credentials:true

  })

);







// ======================================
// LOGGER
// ======================================

if(
process.env.NODE_ENV !== "production"
){

  app.use(
    morgan("dev")
  );

}






// ======================================
// BODY PARSER
// ======================================

app.use(

  express.json({

    limit:"10mb"

  })

);



app.use(

  express.urlencoded({

    extended:true,

    limit:"10mb"

  })

);







// ======================================
// TEST API
// ======================================

app.get("/",(req,res)=>{


  res.status(200).json({


    success:true,


    message:
    "🚀 TOXIC STORE BY PRJ API Running",


    version:
    "1.0.0"


  });


});







// ======================================
// API ROUTES
// ======================================


app.use(

"/api/products",

productRoutes

);



app.use(

"/api/users",

userRoutes

);



app.use(

"/api/orders",

orderRoutes

);



app.use(

"/api/payment",

paymentRoutes

);



app.use(

"/api/admin",

adminRoutes

);







// ======================================
// 404 HANDLER
// ======================================

app.use(

(req,res)=>{


res.status(404).json({


success:false,


message:
"API Route Not Found"


});


}

);







// ======================================
// GLOBAL ERROR HANDLER
// ======================================

app.use(

(err,req,res,next)=>{


console.error(

"ERROR:",

err

);



res.status(

err.status || 500

).json({


success:false,


message:

err.message ||

"Internal Server Error"


});


}

);







module.exports = app;