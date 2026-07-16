import { useContext, useState } from "react";

import { OrderContext } from "../context/OrderContext";

import "../styles/admin.css";


function AdminOrders(){


  const {

    orders = [],

    updateOrderStatus,

    addTrackingId


  } = useContext(OrderContext);




  const [trackingIds,setTrackingIds] = useState({});







  // DTDC INPUT CHANGE

  const handleTrackingChange = (orderId,value)=>{


    setTrackingIds(prev => ({

      ...prev,

      [orderId]:value

    }));


  };








  // SAVE DTDC TRACKING ID

  const saveTracking = (orderId)=>{


    const dtdcId = trackingIds[orderId];



    if(!dtdcId?.trim()){

      alert("Enter DTDC Tracking ID");

      return;

    }




    addTrackingId(

      orderId,

      dtdcId.trim()

    );




    setTrackingIds(prev=>({

      ...prev,

      [orderId]:""

    }));



    alert("DTDC Tracking ID Added");


  };











  return(


    <div className="admin-page">



      <h1>
        Manage Orders
      </h1>






      {

      orders.length === 0 ?



      (


        <h2>
          No Orders Found
        </h2>


      )



      :



      (



      <div className="table-container">



      <table className="product-table">



        <thead>

          <tr>


            <th>
              Order ID
            </th>


            <th>
              Customer
            </th>


            <th>
              Phone
            </th>


            <th>
              Products
            </th>


            <th>
              Amount
            </th>


            <th>
              Payment
            </th>


            <th>
              DTDC Tracking
            </th>


            <th>
              Status
            </th>


          </tr>


        </thead>






        <tbody>


        {


        orders.map(order=>(



          <tr key={order.orderId}>



            <td>

              <b>
                {order.orderId}
              </b>

            </td>








            <td>

              <b>
                {order.customer?.name || "N/A"}
              </b>

              <br/>

              <small>
                {order.customer?.address}
              </small>


            </td>








            <td>

              {order.customer?.phone || "N/A"}

            </td>









            <td>


            {

            order.products?.length > 0 ?


            order.products.map(item=>(


              <p key={item.id}>


                {item.name}

                {" × "}

                {item.qty || 1}


              </p>


            ))



            :


            "No Product"


            }



            </td>








            <td>

              ₹ {order.amount}


            </td>








            <td>


              <b>

                {order.paymentStatus}

              </b>


            </td>









            <td>



            {


            order.trackingId ?



            (


              <span className="tracking-id">


                {order.trackingId}


              </span>


            )



            :



            (


              <div className="tracking-input">


                <input


                  type="text"


                  placeholder="DTDC Tracking ID"


                  value={

                    trackingIds[order.orderId] || ""

                  }


                  onChange={(e)=>


                    handleTrackingChange(

                      order.orderId,

                      e.target.value

                    )


                  }


                />





                <button


                  onClick={()=>


                    saveTracking(order.orderId)

                  }


                >

                  Add


                </button>


              </div>


            )


            }



            </td>









            <td>



            <select


              value={

                order.status ||

                "WAITING PAYMENT"

              }



              onChange={(e)=>


                updateOrderStatus(

                  order.orderId,

                  e.target.value

                )


              }



            >



              <option value="WAITING PAYMENT">
                WAITING PAYMENT
              </option>


              <option value="PAYMENT SUCCESS">
                PAYMENT SUCCESS
              </option>


              <option value="PACKED">
                PACKED
              </option>


              <option value="SHIPPED">
                SHIPPED
              </option>


              <option value="OUT FOR DELIVERY">
                OUT FOR DELIVERY
              </option>


              <option value="DELIVERED">
                DELIVERED
              </option>


            </select>



            </td>







          </tr>



        ))



        }



        </tbody>




      </table>



      </div>



      )


      }




    </div>


  );


}



export default AdminOrders;