import { createContext, useState } from "react";

import {
  createOrderAPI,
  updatePaymentStatusAPI,
  getOrderAPI,
  updateTrackingAPI
} from "../services/orderService";


export const OrderContext = createContext();



export function OrderProvider({ children }) {


  const [orders,setOrders] = useState([]);




  // ===============================
  // CREATE ORDER
  // ===============================

  const createOrder = async(orderData)=>{


    try{


      const response =
      await createOrderAPI(orderData);



      const newOrder =
      response.order || response;



      setOrders(prev=>[

        ...prev,

        newOrder

      ]);



      return response;


    }


    catch(error){


      console.error(
        "Create Order Error:",
        error
      );


      throw error;


    }


  };








  // ===============================
  // PAYMENT SUCCESS UPDATE
  // ===============================

  const paymentSuccess = async(

    orderId,

    paymentDetails

  )=>{


    try{


      const response =

      await updatePaymentStatusAPI(

        orderId,

        {

          paymentStatus:
          "SUCCESS",

          status:
          "PAYMENT SUCCESS",

          ...paymentDetails

        }

      );



      const updatedOrder =
      response.order || response;




      setOrders(prev=>


        prev.map(order=>


          order._id === orderId

          ?

          updatedOrder

          :

          order


        )

      );



      return response;


    }


    catch(error){


      console.error(

        "Payment Update Error:",

        error

      );


      throw error;


    }


  };









  // ===============================
  // GET ORDER BY ID
  // ===============================

  const getOrderById = async(id)=>{


    try{


      const response =
      await getOrderAPI(id);



      return response;


    }


    catch(error){


      console.error(

        "Get Order Error:",

        error

      );


      throw error;


    }


  };









  // ===============================
  // ADMIN UPDATE STATUS
  // ===============================

  const updateOrderStatus = async(

    orderId,

    status

  )=>{


    try{


      const response =

      await updateTrackingAPI(

        orderId,

        {

          status

        }

      );



      const updatedOrder =
      response.order || response;



      setOrders(prev=>


        prev.map(order=>


          order.orderId === orderId

          ?

          updatedOrder

          :

          order


        )

      );



      return response;



    }


    catch(error){


      console.error(

        "Status Update Error:",

        error

      );


      throw error;


    }


  };









  // ===============================
  // ADMIN UPDATE TRACKING ID
  // ===============================

  const updateTrackingId = async(

    orderId,

    trackingId

  )=>{


    try{


      const response =

      await updateTrackingAPI(

        orderId,

        {

          trackingId

        }

      );



      const updatedOrder =
      response.order || response;




      setOrders(prev=>


        prev.map(order=>


          order.orderId === orderId

          ?

          updatedOrder

          :

          order


        )

      );



      return response;



    }


    catch(error){


      console.error(

        "Tracking Update Error:",

        error

      );


      throw error;


    }


  };








  return(


    <OrderContext.Provider


      value={{


        orders,


        createOrder,


        paymentSuccess,


        getOrderById,


        updateOrderStatus,


        updateTrackingId


      }}


    >


      {children}


    </OrderContext.Provider>


  );


}