// ======================================
// LOAD ENVIRONMENT VARIABLES
// ======================================

require("dotenv").config();




// ======================================
// IMPORTS
// ======================================

const app = require("./app");

const connectDB = require("./config/database");






// ======================================
// SERVER CONFIG
// ======================================

const PORT =
process.env.PORT || 5000;







// ======================================
// START SERVER
// ======================================

const startServer = async()=>{


  try{


    // Connect MongoDB Atlas

    await connectDB();





    // Start Express Server

    app.listen(PORT,()=>{


      console.log(
        "================================="
      );


      console.log(
        "🚀 TOXIC STORE API SERVER RUNNING"
      );


      console.log(
        `🌐 PORT : ${PORT}`
      );


      console.log(
        `📅 ENV : ${
          process.env.NODE_ENV || "development"
        }`
      );


      console.log(
        "================================="
      );


    });



  }


  catch(error){


    console.error(
      "❌ SERVER START ERROR"
    );


    console.error(
      error.message
    );


    process.exit(1);


  }


};







// ======================================
// RUN SERVER
// ======================================

startServer();