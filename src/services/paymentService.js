import API from "./api";


// ==========================================
// CREATE RAZORPAY ORDER
// ==========================================

export const createRazorpayOrder = async(amount)=>{

  try{


    const response = await API.post(

      "/payment/create-order",

      {
        amount
      }

    );


    return response.data;


  }

  catch(error){


    console.error(
      "Create Razorpay Error:",
      error
    );


    throw (
      error.response?.data ||
      error.message
    );


  }


};







// ==========================================
// VERIFY RAZORPAY PAYMENT
// ==========================================

export const verifyPayment = async(paymentData)=>{


  try{


    const response = await API.post(

      "/payment/verify-payment",

      paymentData

    );


    return response.data;


  }


  catch(error){


    console.error(
      "Verify Payment Error:",
      error
    );


    throw (
      error.response?.data ||
      error.message
    );


  }


};








// ==========================================
// PAYMENT SUCCESS UPDATE ORDER
// ==========================================

export const paymentSuccess = async(

  orderId,

  paymentDetails

)=>{


  try{


    const response = await API.put(

      `/orders/payment/${orderId}`,

      {


        paymentStatus:
        "SUCCESS",


        status:
        "PAYMENT SUCCESS",


        ...paymentDetails


      }

    );



    return response.data;



  }


  catch(error){


    console.error(

      "Payment Success Update Error:",

      error

    );


    throw (

      error.response?.data ||

      error.message

    );


  }


};









// ==========================================
// PAYMENT FAILED UPDATE ORDER
// ==========================================

export const paymentFailed = async(

  orderId

)=>{


  try{


    const response = await API.put(

      `/orders/payment/${orderId}`,

      {


        paymentStatus:
        "FAILED",


        status:
        "WAITING PAYMENT"


      }

    );



    return response.data;



  }


  catch(error){


    console.error(

      "Payment Failed Update Error:",

      error

    );


    throw (

      error.response?.data ||

      error.message

    );


  }


};